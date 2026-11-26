import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { demoProperties, propertyImages } from '../services/demoData';
import { readJson, writeJson } from '../services/storage';
import { t } from '../locales';

type Props = {
  navigation: any;
  route: any;
  onSetLanguage: (language: 'en' | 'fr') => Promise<void>;
  onLogout: () => Promise<boolean>;
  onResetDemo: () => Promise<boolean>;
};

export default function DesignScreen({ navigation, route, onSetLanguage, onLogout, onResetDemo }: Props) {
  const title = route?.params?.title || 'ImmoGo';
  const routeId: string = route?.name || '';
  const normalized = `${routeId} ${title}`.toLowerCase();
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [language, setLanguage] = useState<'en' | 'fr'>('fr');
  const [records, setRecords] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      readJson<boolean>(`demo_saved_${routeId}`, false),
      readJson<string[]>(`demo_messages_${routeId}`, []),
      readJson<'en' | 'fr'>('language', 'fr'),
      readJson<string[]>(routeId.includes('listing') ? 'demo_listings' : `demo_records_${routeId}`, []),
      readJson<boolean>('demo_notifications_enabled', true),
    ]).then(([isSaved, storedMessages, storedLanguage, storedRecords, notifications]) => {
      if (!active) return;
      setSaved(isSaved);
      setMessages(storedMessages);
      setLanguage(storedLanguage);
      setRecords(storedRecords);
      setNotificationsEnabled(notifications);
    });
    return () => { active = false; };
  }, [routeId]);

  const toggleSaved = async () => {
    const next = !saved;
    if (await writeJson(`demo_saved_${routeId}`, next)) setSaved(next);
    else Alert.alert('Storage error', 'Could not save this item on the device.');
  };

  const openRoute = (name: string, params?: object) => navigation.navigate(name, params);

  const saveDraft = async (storageKey: string, success: string) => {
    if (!draft.trim()) {
      Alert.alert('Required', 'Enter some details before continuing.');
      return;
    }
    const existing = await readJson<string[]>(storageKey, []);
    if (await writeJson(storageKey, [...existing, draft.trim()])) {
      setDraft('');
      Alert.alert('Saved locally', success);
    } else {
      Alert.alert('Storage error', 'Your changes could not be saved.');
    }
  };

  const appendRecord = async (key: string, value: string) => {
    if (!value.trim()) {
      Alert.alert('Required', 'Enter details before saving.');
      return false;
    }
    const current = await readJson<string[]>(key, []);
    const next = [...current, value];
    if (!await writeJson(key, next)) {
      Alert.alert('Storage error', 'Your changes could not be saved.');
      return false;
    }
    setRecords(next);
    setDraft('');
    Alert.alert('Saved locally', 'Your demo information has been saved on this device.');
    return true;
  };

  const onReset = () => Alert.alert('Reset local demo?', 'This removes all saved demo preferences and activity from this device.', [
    { text: t('cancel'), style: 'cancel' },
    { text: t('reset'), style: 'destructive', onPress: () => void onResetDemo().then(ok => { if (!ok) { Alert.alert('Storage error', 'Demo data could not be cleared.'); return; } setSaved(false); setMessages([]); Alert.alert('Demo reset', 'Demo data was cleared.'); }) },
  ]);

  const isSettings = /settings|language|profile/.test(normalized);
  const isChat = /chat|messag/.test(normalized);
  const isForm = /request|application|contact|report|listing|visit|booking|moving|move_estimate/.test(normalized);
  const isDashboard = /dashboard|earnings|commission|leads|matches|provider|agent/.test(normalized);
  const isVerification = /verification|biometric|identity/.test(normalized);
  const isPayment = /payment|transaction|subscription|financing|insurance/.test(normalized);
  const isListing = /add_edit_listing|my_listings/.test(routeId);
  const isNotification = /notification/.test(normalized);
  const isRadar = /radar|match/.test(normalized);

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" style={styles.icon} onPress={() => navigation.goBack()}><Ionicons name="chevron-back" size={22} color="#0A1F6E" /></Pressable>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Save this screen" style={styles.icon} onPress={() => void toggleSaved()}><Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={21} color="#0A1F6E" /></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.badge}><Ionicons name="information-circle" size={15} color="#0B63E5" /><Text style={styles.badgeText}> Prototype local</Text></View>
          <Text style={styles.heading}>{title}</Text>
          <Text style={styles.body}>{isVerification
            ? 'La vérification réelle nécessite le service et les documents officiels. Cette démonstration ne vérifie pas votre identité.'
            : 'Cette fonctionnalité utilise uniquement des données de démonstration enregistrées sur votre appareil.'}</Text>
        </View>

        {isSettings && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t('language')}</Text>
            <View style={styles.row}>
              {(['fr', 'en'] as const).map(item => (
                <Pressable key={item} style={[styles.action, language === item && styles.actionActive]} onPress={() => void onSetLanguage(item).then(() => setLanguage(item))}>
                  <Text style={[styles.actionText, language === item && styles.actionTextActive]}>{item === 'fr' ? 'Français' : 'English'}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable style={styles.menu} onPress={() => openRoute('05_language_and_city_selection')}><Ionicons name="language-outline" size={19} color="#0B63E5" /><Text style={styles.menuText}>{t('language')}</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
            <Pressable style={styles.menu} onPress={() => void onLogout().then(ok => { if (ok) navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] }); else Alert.alert('Storage error', 'Could not end the local demo session.'); })}><Ionicons name="log-out-outline" size={19} color="#BA1A1A" /><Text style={[styles.menuText, { color: '#BA1A1A' }]}>{t('logout')}</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
            <Pressable style={styles.menu} onPress={onReset}><Ionicons name="refresh-outline" size={19} color="#BA1A1A" /><Text style={[styles.menuText, { color: '#BA1A1A' }]}>{t('demoReset')}</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
          </View>
        )}

        {isChat && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Conversation de démonstration</Text>
            {messages.map((message, index) => <View key={`${index}-${message}`} style={styles.message}><Text style={styles.body}>{message}</Text></View>)}
            <TextInput value={draft} onChangeText={setDraft} placeholder="Écrire un message..." style={styles.input} />
            <Pressable style={styles.primary} onPress={() => void saveDraft(`demo_messages_${routeId}`, 'Message ajouté à la conversation locale.').then(async () => setMessages(await readJson(`demo_messages_${routeId}`, [])))}><Text style={styles.primaryText}>Envoyer</Text></Pressable>
          </View>
        )}

        {isForm && !isChat && !isListing && !isPayment && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Détails de votre demande</Text>
            <TextInput value={draft} onChangeText={setDraft} placeholder="Ajoutez les informations nécessaires..." multiline style={[styles.input, styles.multiline]} />
            <Pressable style={styles.primary} onPress={() => void saveDraft(`demo_requests_${routeId}`, 'Votre demande a été ajoutée à vos données locales.')}><Text style={styles.primaryText}>Enregistrer la demande</Text></Pressable>
            <Pressable style={styles.menu} onPress={() => openRoute('26_my_visits')}><Ionicons name="calendar-outline" size={19} color="#0B63E5" /><Text style={styles.menuText}>Voir mes visites et demandes</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
          </View>
        )}

        {isDashboard && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Accès rapides</Text>
            <Text style={styles.body}>Annonces de démonstration disponibles : {demoProperties.length} · Demandes enregistrées ici : {records.length}</Text>
            <Pressable style={styles.menu} onPress={() => openRoute('48_add_edit_listing')}><Ionicons name="add-circle-outline" size={20} color="#0B63E5" /><Text style={styles.menuText}>Ajouter une annonce de démo</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
            <Pressable style={styles.menu} onPress={() => openRoute('49_my_listings')}><Ionicons name="home-outline" size={20} color="#0B63E5" /><Text style={styles.menuText}>Gérer mes annonces</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
            <Pressable style={styles.menu} onPress={() => openRoute('50_leads_inbox')}><Ionicons name="people-outline" size={20} color="#0B63E5" /><Text style={styles.menuText}>Voir les demandes</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
          </View>
        )}

        {isListing && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{routeId.includes('my_listings') ? 'Mes annonces locales' : 'Créer une annonce de démonstration'}</Text>
            {routeId.includes('my_listings') && records.map((record, index) => <Text key={`${record}-${index}`} style={styles.message}>{record}</Text>)}
            <TextInput value={draft} onChangeText={setDraft} placeholder="Titre et description du logement" multiline style={[styles.input, styles.multiline]} />
            <Pressable style={styles.primary} onPress={() => void appendRecord('demo_listings', draft.trim())}><Text style={styles.primaryText}>{routeId.includes('my_listings') ? 'Ajouter une annonce' : 'Enregistrer mon annonce'}</Text></Pressable>
            <Text style={styles.subText}>Annonce locale de démonstration, non publiée et sans propriétaire réel.</Text>
          </View>
        )}

        {isPayment && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Paiement de démonstration</Text>
            <Text style={styles.body}>Aucun paiement réel n’est traité dans cette version.</Text>
            <View style={styles.row}>
              {['Orange Money', 'MTN MoMo'].map(method => <Pressable key={method} onPress={() => setPaymentMethod(method)} style={[styles.action, paymentMethod === method && styles.actionActive]}><Text style={[styles.actionText, paymentMethod === method && styles.actionTextActive]}>{method}</Text></Pressable>)}
            </View>
            <Pressable style={styles.primary} onPress={() => {
              if (!paymentMethod) { Alert.alert('Choisissez un moyen', 'Sélectionnez Orange Money ou MTN MoMo pour continuer la simulation.'); return; }
              void appendRecord('demo_transactions', `${new Date().toLocaleDateString()} · ${paymentMethod} · simulation uniquement`);
            }}><Text style={styles.primaryText}>Simuler sans débit</Text></Pressable>
          </View>
        )}

        {isNotification && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Préférences de notification locales</Text>
            <Pressable style={styles.menu} onPress={() => void writeJson('demo_notifications_enabled', !notificationsEnabled).then(ok => { if (ok) setNotificationsEnabled(!notificationsEnabled); else Alert.alert('Storage error', 'Notification settings could not be saved.'); })}>
              <Ionicons name="notifications-outline" size={20} color="#0B63E5" />
              <Text style={styles.menuText}>Notifications {notificationsEnabled ? 'activées' : 'désactivées'}</Text>
              <Ionicons name={notificationsEnabled ? 'checkmark-circle' : 'close-circle'} size={21} color={notificationsEnabled ? '#22A447' : '#727786'} />
            </Pressable>
            <Text style={styles.body}>Les alertes sont générées localement; aucune notification serveur n’est envoyée.</Text>
          </View>
        )}

        {isRadar && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Correspondances locales</Text>
            <Text style={styles.body}>Parcourez les annonces de démonstration correspondant à vos critères.</Text>
            <Pressable style={styles.primary} onPress={() => openRoute('SearchResults')}><Text style={styles.primaryText}>Voir les logements correspondants</Text></Pressable>
            <Pressable style={styles.menu} onPress={() => openRoute('SearchFilters')}><Ionicons name="options-outline" size={19} color="#0B63E5" /><Text style={styles.menuText}>Modifier les critères</Text><Ionicons name="chevron-forward" size={18} color="#727786" /></Pressable>
          </View>
        )}

        {isVerification && <Pressable style={styles.primary} onPress={() => Alert.alert('Not available in demo', 'This action requires a real verification provider and cannot be simulated as successful.')}><Text style={styles.primaryText}>En savoir plus</Text></Pressable>}

        {!isSettings && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Explorer les logements de démonstration</Text>
            {demoProperties.slice(0, 3).map(property => (
              <Pressable key={property.id} style={styles.propertyRow} onPress={() => openRoute('PropertyDetails', { propertyId: property.id })}>
                <View style={styles.propertyThumb}><Ionicons name="home-outline" size={22} color="#0B63E5" /></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.menuText}>{property.title}</Text>
                  <Text style={styles.subText}>{property.neighborhood}, {property.city} · {property.price.toLocaleString('fr-FR')} FCFA</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#727786" />
              </Pressable>
            ))}
            <View style={styles.row}>
              <Pressable style={styles.action} onPress={() => openRoute('SearchResults')}><Ionicons name="search" size={18} color="#0B63E5" /><Text style={styles.actionText}> {t('search')}</Text></Pressable>
              <Pressable style={styles.action} onPress={() => openRoute('Favorites')}><Ionicons name="heart-outline" size={18} color="#0B63E5" /><Text style={styles.actionText}> {t('favorites')}</Text></Pressable>
            </View>
            <View style={styles.row}>
              <Pressable style={styles.action} onPress={() => openRoute('40_services_marketplace')}><Ionicons name="construct-outline" size={18} color="#0B63E5" /><Text style={styles.actionText}> Services</Text></Pressable>
              <Pressable style={styles.action} onPress={() => Share.share({ title, message: `${title} — ImmoGo Cameroon` })}><Ionicons name="share-social-outline" size={18} color="#0B63E5" /><Text style={styles.actionText}> Share</Text></Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page:{flex:1,backgroundColor:'#F7F9FF'},header:{minHeight:64,paddingHorizontal:16,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},icon:{width:42,height:42,borderRadius:21,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},title:{fontSize:16,fontWeight:'800',color:'#0A1F6E',flex:1,textAlign:'center',marginHorizontal:8},content:{padding:16,gap:12,paddingBottom:30},
  card:{backgroundColor:'#fff',borderRadius:18,padding:16,shadowColor:'#0A1F6E',shadowOpacity:.07,shadowRadius:10,elevation:2},badge:{alignSelf:'flex-start',borderRadius:15,backgroundColor:'#E1EBFF',paddingHorizontal:9,paddingVertical:6,flexDirection:'row',alignItems:'center'},badgeText:{color:'#0B63E5',fontWeight:'800',fontSize:11},heading:{fontSize:22,fontWeight:'800',color:'#0A1F6E',marginTop:14},body:{fontSize:14,color:'#424654',lineHeight:21,marginTop:8},cardTitle:{fontSize:16,fontWeight:'800',color:'#0A1F6E',marginBottom:10},
  row:{flexDirection:'row',gap:10,marginTop:12},action:{flex:1,minHeight:44,borderRadius:22,backgroundColor:'#EDF1F8',alignItems:'center',justifyContent:'center',flexDirection:'row'},actionActive:{backgroundColor:'#0B63E5'},actionText:{color:'#0B63E5',fontWeight:'800',fontSize:13},actionTextActive:{color:'#fff'},
  menu:{minHeight:52,flexDirection:'row',alignItems:'center',gap:10,borderBottomWidth:1,borderBottomColor:'#EDF0F5'},menuText:{fontSize:13,fontWeight:'700',color:'#0A1F6E',flex:1},subText:{fontSize:11,color:'#727786',marginTop:3},propertyRow:{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:9,borderBottomWidth:1,borderBottomColor:'#EDF0F5'},propertyThumb:{width:46,height:46,borderRadius:12,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},
  input:{minHeight:48,backgroundColor:'#F7F9FF',borderWidth:1,borderColor:'#D9E0EC',borderRadius:12,paddingHorizontal:12,color:'#0A1F6E'},multiline:{minHeight:100,textAlignVertical:'top',paddingTop:12},primary:{minHeight:48,borderRadius:24,backgroundColor:'#0B63E5',alignItems:'center',justifyContent:'center',marginTop:10},primaryText:{color:'#fff',fontWeight:'800'},message:{padding:10,borderRadius:12,backgroundColor:'#EDF1F8',marginVertical:4},
});
