import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  Share,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import DesignScreen from './src/components/DesignScreen';
import { demoProperties, propertyImages } from './src/services/demoData';
import { readJson, writeJson, resetDemoData } from './src/services/storage';
import { setLanguage as setLocaleLanguage, t } from './src/locales';

type RootStackParamList = {
  Splash: undefined; Welcome: undefined; Onboarding1: undefined; Onboarding2: undefined;
  Onboarding3: undefined; Login: undefined; Role: undefined; Registration: undefined;
  OTP: undefined; LanguageCity: undefined; ForgotPassword: undefined; ResetPassword: undefined;
  ProfileSetup: undefined; Biometric: undefined; Verification: undefined; SearchListings: undefined;
  SearchResults: undefined; SearchFilters: undefined; MapSearch: undefined; PropertyDetails: undefined;
  Gallery: undefined; Favorites: undefined; SearchAlerts: undefined; Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
type AppLocalState = {
  favorites: string[];
  bookings: { propertyId: string; date: string }[];
  language: 'en' | 'fr';
  toggleFavorite: (id: string) => Promise<void>;
  addBooking: (propertyId: string, date: string) => Promise<void>;
  setLanguage: (language: 'en' | 'fr') => Promise<void>;
};
const LocalContext = createContext<AppLocalState | null>(null);
function useLocal(): AppLocalState {
  const value = useContext(LocalContext);
  if (!value) throw new Error('useLocal must be used inside LocalContext.Provider');
  return value;
}
const C = {
  primary: '#0B63E5', pale: '#F7F9FF', navy: '#0A1F6E',
  text: '#424654', surface: '#F2F6FD', green: '#22A447',
};

const photos = {
  duplex: require('./assets/photos/duplex.jpg'),
  villa: require('./assets/photos/villa.jpg'),
  living: require('./assets/photos/living-room.jpg'),
  apartment: require('./assets/photos/apartment.jpg'),
  bedroom: require('./assets/photos/bedroom.jpg'),
  kitchen: require('./assets/photos/kitchen.jpg'),
  bathroom: require('./assets/photos/bathroom.jpg'),
  movers: require('./assets/photos/movers.jpg'),
  provider: require('./assets/photos/provider.jpg'),
};

const properties = demoProperties.map((property, index) => ({
  ...property,
  location: `${property.neighborhood}, ${property.city}`,
  price: property.price.toLocaleString('fr-FR'),
  area: `${property.area} m²`,
  image: propertyImages[property.image],
}));

function Header({ title, navigation, back = true }: { title?: string; navigation: any; back?: boolean }) {
  return (
    <View style={styles.header}>
      {back ? (
        <Pressable style={styles.iconButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={C.navy} />
        </Pressable>
      ) : <View style={{ width: 42 }} />}
      {title ? <Text style={styles.headerTitle}>{title}</Text> : <View style={styles.logoRow}><View style={styles.logoMark}><Ionicons name="home" size={18} color={C.primary} /></View><Text style={styles.logoText}>ImmoGo</Text></View>}
      <Pressable accessibilityRole="button" accessibilityLabel="Notifications" style={styles.iconButton} onPress={() => navigation.navigate('55_notifications')}><Ionicons name="notifications-outline" size={21} color={C.navy} /></Pressable>
    </View>
  );
}

function PrimaryButton({ label, onPress, secondary = false }: { label: string; onPress: () => void; secondary?: boolean }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.primaryButton, secondary && styles.secondaryButton, pressed && { opacity: 0.85 }]}>
      <Text style={[styles.primaryButtonText, secondary && { color: C.primary }]}>{label}</Text>
    </Pressable>
  );
}

function Splash({ navigation }: any) {
  React.useEffect(() => { const timer = setTimeout(() => navigation.replace('Welcome'), 2200); return () => clearTimeout(timer); }, []);
  return (
    <SafeAreaView style={[styles.center, { backgroundColor: C.pale }]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.splashMark}><Ionicons name="home" size={48} color={C.primary} /></View>
      <Text style={styles.splashTitle}>ImmoGo</Text>
      <Text style={styles.splashSub}>CAMEROUN</Text>
    </SafeAreaView>
  );
}

function Welcome({ navigation }: any) {
  const { language, setLanguage } = useLocal();
  return (
    <SafeAreaView style={styles.page}>
      <Header navigation={navigation} back={false} />
      <View style={styles.languageRow}><Pressable accessibilityRole="button" onPress={() => void setLanguage('fr')} style={[styles.lang, language === 'fr' && styles.langActive]}><Text style={language === 'fr' ? styles.langTextActive : styles.langText}>FR</Text></Pressable><Pressable accessibilityRole="button" onPress={() => void setLanguage('en')} style={[styles.lang, language === 'en' && styles.langActive]}><Text style={language === 'en' ? styles.langTextActive : styles.langText}>EN</Text></Pressable></View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 28 }}>
        <View style={styles.welcomeImageWrap}>
          <Image source={photos.apartment} style={styles.welcomeImage} contentFit="cover" />
          <View style={styles.verifiedOverlay}><Ionicons name="shield-checkmark" size={15} color={C.primary} /><Text style={styles.verifiedText}> MINHDU Vérifié</Text></View>
        </View>
        <View style={{ alignItems: 'center', marginTop: 24 }}>
          <View style={styles.tag}><Text style={styles.tagText}>IMMOBILIER & SERVICES DE CONFIANCE</Text></View>
          <Text style={styles.heroTitle}>Trouvez votre logement idéal sans mauvaise surprise</Text>
          <Text style={styles.heroSub}>La plateforme immobilière et de services à domicile pour le Cameroun avec sécurité, vérification et paiement mobile.</Text>
        </View>
        <View style={{ marginTop: 28, gap: 12 }}>
          <PrimaryButton label="Commencer maintenant  →" onPress={() => navigation.navigate('Onboarding1')} />
          <PrimaryButton label="J’ai déjà un compte" onPress={() => navigation.navigate('Login')} secondary />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Onboarding({ navigation, step }: { navigation: any; step: number }) {
  const data = [
    { title: 'Trouvez votre logement', sub: 'Explorez des maisons et appartements vérifiés près de chez vous.', image: photos.duplex },
    { title: 'Payez et réservez en sécurité', sub: 'Utilisez Orange Money ou MTN MoMo pour vos paiements.', image: photos.bathroom },
    { title: 'L’ImmoGo Radar vous met en relation', sub: 'Recevez des offres correspondant exactement à vos besoins.', image: photos.provider },
  ][step - 1];
  return (
    <SafeAreaView style={styles.page}>
      <Header navigation={navigation} back={false} />
      <View style={{ flex: 1, paddingHorizontal: 20, alignItems: 'center' }}>
        <View style={styles.onboardingImage}><Image source={data.image} style={{ flex: 1 }} contentFit="cover" /></View>
        <View style={styles.pagination}>{[1, 2, 3].map(i => <View key={i} style={[styles.dot, i === step && styles.dotActive]} />)}</View>
        <Text style={styles.heroTitle}>{data.title}</Text>
        <Text style={styles.heroSub}>{data.sub}</Text>
        <View style={styles.bottomActions}>
          {step > 1 ? <Pressable onPress={() => navigation.navigate(`Onboarding${step - 1}` as any)}><Text style={styles.skipText}>Précédent</Text></Pressable> : <Pressable onPress={() => navigation.navigate('Role')}><Text style={styles.skipText}>Passer</Text></Pressable>}
          <PrimaryButton label={step === 3 ? 'Commencer' : 'Suivant'} onPress={() => navigation.navigate(step === 3 ? 'Role' : `Onboarding${step + 1}` as any)} />
        </View>
      </View>
    </SafeAreaView>
  );
}

function InputField({ label, placeholder, secure, value, onChangeText, keyboardType }: { label: string; placeholder: string; secure?: boolean; value?: string; onChangeText?: (value: string) => void; keyboardType?: 'default' | 'email-address' | 'phone-pad' }) {
  const [visible, setVisible] = useState(false);
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput value={value} onChangeText={onChangeText} keyboardType={keyboardType} autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'} secureTextEntry={secure && !visible} placeholder={placeholder} placeholderTextColor="#727786" style={styles.input} />
        {secure && <Pressable onPress={() => setVisible(v => !v)}><Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={21} color={C.text} /></Pressable>}
      </View>
    </View>
  );
}

function Login({ navigation }: any) {
  const [loading, setLoading] = useState(false);
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  return (
    <SafeAreaView style={styles.page}>
      <Header navigation={navigation} title="Connexion" />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>Bienvenue sur ImmoGo</Text>
        <Text style={styles.heroSub}>Connectez-vous pour gérer vos recherches et réservations.</Text>
        <View style={{ height: 24 }} />
        <InputField label="Téléphone ou email" placeholder="Ex. 6 70 00 00 00" value={identity} onChangeText={setIdentity} />
        <InputField label="Mot de passe" placeholder="Votre mot de passe" secure value={password} onChangeText={setPassword} />
        <Pressable onPress={() => navigation.navigate('ForgotPassword')}><Text style={[styles.link, { alignSelf: 'flex-end', marginBottom: 18 }]}>Mot de passe oublié ?</Text></Pressable>
        <PrimaryButton label={loading ? 'Connexion...' : 'Se connecter'} onPress={() => {
          if (!identity.trim() || !password) { Alert.alert('Informations requises', 'Saisissez votre téléphone ou email et votre mot de passe.'); return; }
          setLoading(true);
          void readJson<{ role?: string }>('demo_registration', {}).then(account => writeJson('demo_session', { identity, role: account.role || 'Tenant', loggedIn: true })).then(ok => {
            setLoading(false);
            if (ok) navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
            else Alert.alert('Erreur', 'La session locale n’a pas pu être enregistrée.');
          });
        }} />
        <Pressable style={{ marginTop: 18 }} onPress={() => navigation.navigate('Registration')}><Text style={styles.centerText}>Nouveau sur ImmoGo ? <Text style={styles.link}>Créer un compte</Text></Text></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Registration({ navigation, route }: any) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <SafeAreaView style={styles.page}>
      <Header navigation={navigation} title="Créer un compte" />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>Rejoignez ImmoGo</Text>
        <InputField label="Nom complet" placeholder="Votre nom" value={name} onChangeText={setName} />
        <InputField label="Téléphone" placeholder="+237 6XX XXX XXX" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <InputField label="Email" placeholder="nom@exemple.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <InputField label="Mot de passe" placeholder="Au moins 6 caractères" value={password} onChangeText={setPassword} secure />
        <PrimaryButton label="Créer mon compte" onPress={() => {
          if (!name.trim() || phone.trim().length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
            Alert.alert('Vérifiez le formulaire', 'Indiquez votre nom, un numéro valide, un email valide et un mot de passe de 6 caractères minimum.');
            return;
          }
          void readJson<string>('demo_role', route.params?.role || 'Tenant').then(role => writeJson('demo_registration', { name, phone, email, role })).then(ok => {
            if (ok) navigation.navigate('OTP', { email });
            else Alert.alert('Erreur', 'Impossible d’enregistrer le compte de démonstration.');
          });
        }} />
        <Text style={[styles.centerText, { marginTop: 16 }]}>Démo locale uniquement. Aucun mot de passe n’est enregistré.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ChoiceScreen({ navigation, route, title, choices }: { navigation: any; route: any; title: string; choices: string[] }) {
  const [selected, setSelected] = useState(route.params?.selected || choices[0]);
  useEffect(() => {
    if (route.params?.selected) setSelected(route.params.selected);
  }, [route.params?.selected]);
  return (
    <SafeAreaView style={styles.page}>
      <Header navigation={navigation} title={title} />
      <View style={{ padding: 20, flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {choices.map(choice => (
          <Pressable key={choice} onPress={() => setSelected(choice)} style={[styles.choiceCard, selected === choice && styles.choiceSelected]}>
            <View style={[styles.choiceIcon, selected === choice && { backgroundColor: C.primary }]}><Ionicons name={choice.includes('Pro') ? 'construct-outline' : 'person-outline'} size={22} color={selected === choice ? '#fff' : C.primary} /></View>
            <Text style={styles.choiceText}>{choice}</Text>
            <Ionicons name={selected === choice ? 'radio-button-on' : 'radio-button-off'} size={22} color={selected === choice ? C.primary : '#727786'} />
          </Pressable>
        ))}
        <View style={{ marginTop: 'auto' }}><PrimaryButton label="Continuer" onPress={() => {
          if (title === 'Choisissez votre rôle') void writeJson('demo_role', selected).then(ok => { if (ok) navigation.navigate('Registration', { role: selected }); else Alert.alert('Erreur', 'Le rôle n’a pas pu être enregistré.'); });
          else navigation.navigate('OTP');
        }} /></View>
      </View>
    </SafeAreaView>
  );
}

function OTP({ navigation, route }: any) {
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(45);
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds(value => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return (
    <SafeAreaView style={styles.page}>
      <Header navigation={navigation} title="Vérification" />
      <View style={{ padding: 20 }}>
        <Text style={styles.sectionTitle}>Entrez le code reçu</Text>
        <Text style={styles.heroSub}>Un code à six chiffres a été envoyé sur votre téléphone.</Text>
        <TextInput value={code} onChangeText={t => setCode(t.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" style={styles.otpInput} maxLength={6} />
        <Pressable disabled={seconds > 0} onPress={() => setSeconds(45)}><Text style={[styles.centerText, { marginBottom: 20, color: seconds > 0 ? C.text : C.primary }]}>{seconds > 0 ? `Renvoyer le code dans 0:${String(seconds).padStart(2, '0')}` : 'Renvoyer le code de démo'}</Text></Pressable>
        <Text style={[styles.centerText, { marginBottom: 12 }]}>Code de démonstration : 123456</Text>
        <PrimaryButton label="Vérifier" onPress={() => {
          if (code !== '123456') { Alert.alert('Code invalide', 'Utilisez le code de démonstration 123456.'); return; }
          void readJson<{ role?: string }>('demo_registration', {}).then(account => writeJson('demo_session', { loggedIn: !route.params?.recovery, role: account.role || 'Tenant' })).then(ok => {
            if (ok) {
              const nextRoute = route.params?.recovery ? 'ResetPassword' : route.params?.email ? 'LanguageCity' : 'Home';
              navigation.reset({ index: 0, routes: [{ name: nextRoute, params: route.params?.email ? { fromSignup: true } : undefined }] });
            }
            else Alert.alert('Erreur', 'Impossible d’enregistrer la session locale.');
          });
        }} />
      </View>
    </SafeAreaView>
  );
}

function PropertyCard({ item, navigation, compact = false }: { item: typeof properties[number]; navigation: any; compact?: boolean }) {
  const { favorites, toggleFavorite } = useLocal();
  const fav = favorites.includes(item.id);
  return (
    <Pressable onPress={() => navigation.navigate('PropertyDetails', { propertyId: item.id })} style={[styles.propertyCard, compact && { width: 280 }]}>
      <View style={styles.propertyImageWrap}>
        <Image source={item.image} style={styles.propertyImage} contentFit="cover" cachePolicy="memory-disk" transition={180} />
        <View style={styles.verifiedBadge}><Ionicons name="information-circle-outline" size={14} color={C.primary} /><Text style={styles.verifiedBadgeText}> {t('home.sampleBadge')}</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel={t(fav ? 'property.removeFavorite' : 'property.addFavorite')} onPress={() => void toggleFavorite(item.id)} style={styles.favoriteButton}><Ionicons name={fav ? 'heart' : 'heart-outline'} size={20} color={fav ? '#BA1A1A' : C.navy} /></Pressable>
        <View style={styles.priceTag}><Text style={styles.priceText}>{item.price}</Text><Text style={styles.priceUnit}> {t(item.transaction === 'Rent' ? 'property.perMonth' : 'property.salePrice')}</Text></View>
      </View>
      <View style={{ padding: 14 }}>
        <Text style={styles.propertyTitle}>{item.title}</Text>
        <View style={styles.locationRow}><Ionicons name="location-outline" size={15} color={C.primary} /><Text style={styles.locationText}> {item.location}</Text></View>
        <View style={styles.specRow}>
          <Text style={styles.spec}><MaterialCommunityIcons name="bed-outline" size={16} color={C.primary} /> {item.beds} {t('property.beds')}</Text>
          <Text style={styles.spec}><MaterialCommunityIcons name="shower" size={16} color={C.primary} /> {item.baths} {t('property.baths')}</Text>
          <Text style={styles.spec}><Ionicons name="resize-outline" size={15} color={C.primary} /> {item.area}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function Home({ navigation }: any) {
  const { language, setLanguage } = useLocal();
  const [query, setQuery] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [transaction, setTransaction] = useState<'rent' | 'buy'>('rent');
  const [city, setCity] = useState('Douala');
  const [greetingName, setGreetingName] = useState('');
  const [localListings, setLocalListings] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const refreshLocalData = async () => {
    const [storedCity, profile, listings] = await Promise.all([
      readJson<string>('city', 'Douala'),
      readJson<{ name?: string }>('demo_profile', {}),
      readJson<string[]>('demo_listings', []),
    ]);
    setCity(storedCity);
    setGreetingName(profile.name || '');
    setLocalListings(listings);
  };

  useEffect(() => {
    void refreshLocalData();
    const unsubscribe = navigation.addListener('focus', refreshLocalData);
    return unsubscribe;
  }, [navigation]);

  const refresh = async () => {
    setRefreshing(true);
    await refreshLocalData();
    setRefreshing(false);
  };

  const openResults = (overrides: Record<string, unknown> = {}) => navigation.navigate('SearchResults', {
    query: query || city,
    transaction,
    filters: { type: propertyType || undefined, ...overrides },
  });

  const categoryCards = [
    { key: 'apartment', type: 'Apartment', icon: 'business-outline' },
    { key: 'house', type: 'House', icon: 'home-outline' },
    { key: 'villa', type: 'Villa', icon: 'sunny-outline' },
    { key: 'studio', type: 'Studio', icon: 'square-outline' },
    { key: 'commercial', type: 'Commercial', icon: 'storefront-outline' },
    { key: 'land', type: 'Land', icon: 'map-outline' },
  ];
  const services = [
    { key: 'rental', icon: 'key-outline', route: 'SearchResults', params: { filters: { type: 'Apartment', transaction: 'Rent' } } },
    { key: 'purchase', icon: 'home-outline', route: 'SearchResults', params: { filters: { type: 'Villa', transaction: 'Buy' } } },
    { key: 'sales', icon: 'pricetag-outline', route: '48_add_edit_listing' },
    { key: 'moving', icon: 'car-outline', route: '36_move_estimate' },
    { key: 'maintenance', icon: 'construct-outline', route: '40_services_marketplace' },
    { key: 'cleaning', icon: 'sparkles-outline', route: '41_service_request', params: { service: 'Cleaning' } },
    { key: 'insurance', icon: 'shield-checkmark-outline', route: '45_insurance_offers' },
    { key: 'financing', icon: 'wallet-outline', route: '46_financing_application' },
    { key: 'care', icon: 'heart-outline', route: '44_immogo_care' },
  ];
  const locations = [
    { name: 'Douala', image: photos.duplex },
    { name: 'Yaoundé', image: photos.villa },
    { name: 'Buea', image: photos.apartment },
    { name: 'Limbe', image: photos.living },
    { name: 'Kribi', image: photos.bedroom },
  ];
  const agents = [
    { name: 'Jean-Pierre M.', location: 'Douala', specialty: t('home.agent.specialty'), photo: photos.provider },
    { name: 'Aline N.', location: 'Yaoundé', specialty: t('home.agent.specialty2'), photo: photos.apartment },
    { name: 'Marc T.', location: 'Buea', specialty: t('home.agent.specialty3'), photo: photos.villa },
  ];
  const faqs = ['find', 'contact', 'visits', 'radar', 'publish', 'services'];

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.homeHeader}>
        <View style={styles.homeBrand}>
          <View style={styles.logoMark}><Ionicons name="home" size={18} color={C.primary} /></View>
          <View style={{ flexShrink: 1 }}><Text style={styles.logoText}>ImmoGo</Text><Text numberOfLines={1} ellipsizeMode="tail" style={styles.homeGreeting}>{t('home.greeting')}{greetingName ? `, ${greetingName}` : ''}</Text></View>
        </View>
        <View style={styles.homeHeaderActions}>
          <Pressable accessibilityLabel={t('home.changeLanguage')} onPress={() => void setLanguage(language === 'fr' ? 'en' : 'fr')} style={styles.languageToggle}><Text style={styles.languageToggleText}>{language.toUpperCase()}</Text></Pressable>
          <Pressable accessibilityLabel={t('notifications')} onPress={() => navigation.navigate('55_notifications')} style={styles.iconButton}><Ionicons name="notifications-outline" size={21} color={C.navy} /></Pressable>
          <Pressable accessibilityLabel={t('profile')} onPress={() => navigation.navigate('immogo_profile')} style={styles.homeAvatar}><Ionicons name="person" size={18} color="#fff" /></Pressable>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.homeScroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void refresh()} tintColor={C.primary} />}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.homeContent}>
          <Pressable onPress={() => navigation.navigate('05_language_and_city_selection')} style={styles.homeLocation}><Ionicons name="location" size={18} color={C.primary} /><Text style={styles.homeLocationText}>{city}, {t('home.country')}</Text><Ionicons name="chevron-down" size={16} color={C.text} /></Pressable>

          <View style={styles.homeHero}>
            <Image source={photos.apartment} style={styles.homeHeroImage} contentFit="cover" cachePolicy="memory-disk" transition={250} />
            <LinearGradient colors={['transparent', 'rgba(0,20,70,0.82)']} style={styles.homeHeroShade}>
              <Text style={styles.homeHeroTitle}>{t('home.hero.title')}</Text>
              <Text style={styles.homeHeroBody}>{t('home.hero.body')}</Text>
              <View style={styles.homeHeroActions}>
                <Pressable style={styles.homeHeroPrimary} onPress={() => navigation.navigate('SearchResults')}><Text style={styles.homeHeroPrimaryText}>{t('home.hero.properties')}</Text></Pressable>
                <Pressable style={styles.homeHeroSecondary} onPress={() => navigation.navigate('40_services_marketplace')}><Text style={styles.homeHeroSecondaryText}>{t('home.hero.services')}</Text></Pressable>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.homeSection}>
            <Text style={styles.homeSectionTitle}>{t('home.search.title')}</Text>
            <View style={styles.searchBig}><Ionicons name="search" size={21} color={C.primary} /><TextInput value={query} onChangeText={setQuery} style={styles.homeSearchInput} placeholder={t('home.search.placeholder')} returnKeyType="search" onSubmitEditing={() => openResults()} /></View>
            <View style={styles.homeChoiceRow}>
              <Pressable onPress={() => setTransaction('rent')} style={[styles.homeChoice, transaction === 'rent' && styles.homeChoiceActive]}><Text style={[styles.homeChoiceText, transaction === 'rent' && styles.homeChoiceTextActive]}>{t('home.search.rent')}</Text></Pressable>
              <Pressable onPress={() => setTransaction('buy')} style={[styles.homeChoice, transaction === 'buy' && styles.homeChoiceActive]}><Text style={[styles.homeChoiceText, transaction === 'buy' && styles.homeChoiceTextActive]}>{t('home.search.buy')}</Text></Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeChipList}>
              {categoryCards.map(category => <Pressable key={category.key} onPress={() => setPropertyType(propertyType === category.type ? '' : category.type)} style={[styles.chip, propertyType === category.type && styles.chipActive]}><Text style={[styles.chipText, propertyType === category.type && styles.homeActiveChipText]}>{t(`home.category.${category.key}`)}</Text></Pressable>)}
            </ScrollView>
            <View style={styles.searchRow}>
              <Pressable onPress={() => openResults()} style={[styles.primaryButton, styles.homeSearchAction]}><Ionicons name="search" size={18} color="#fff" /><Text style={styles.primaryButtonText}> {t('home.search.button')}</Text></Pressable>
              <Pressable accessibilityLabel={t('filters')} onPress={() => navigation.navigate('SearchFilters', { transaction: transaction === 'buy' ? 'Buy' : 'Rent', type: propertyType, query })} style={styles.filterButton}><Ionicons name="options-outline" size={22} color="#fff" /></Pressable>
            </View>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.category.title')} action={t('home.seeAll')} onPress={() => navigation.navigate('SearchListings')} />
            <View style={styles.homeCategoryGrid}>{categoryCards.map(category => <Pressable key={category.key} onPress={() => navigation.navigate('SearchResults', { type: category.type, filters: { type: category.type } })} style={styles.homeCategoryCard}><View style={styles.homeCategoryIcon}><Ionicons name={category.icon as any} size={23} color={C.primary} /></View><Text style={styles.homeCategoryText}>{t(`home.category.${category.key}`)}</Text></Pressable>)}</View>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.featured.title')} action={t('home.seeAll')} onPress={() => navigation.navigate('SearchResults')} />
            <FlatList horizontal data={properties.slice(0, 7)} keyExtractor={item => item.id} renderItem={({ item }) => <PropertyCard item={item} navigation={navigation} compact />} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeHorizontalList} />
            <Text style={styles.homeDemoNote}>{t('home.demoPhoto')}</Text>
          </View>

          <View style={styles.homeSection}>
            <Image source={photos.living} style={styles.homeAboutImage} contentFit="cover" cachePolicy="memory-disk" transition={250} />
            <Text style={styles.homeEyebrow}>{t('home.about.eyebrow')}</Text>
            <Text style={styles.homeSectionTitle}>{t('home.about.title')}</Text>
            <Text style={styles.homeBody}>{t('home.about.body')}</Text>
            <View style={styles.homeBenefits}>{['home.about.benefit1','home.about.benefit2','home.about.benefit3'].map(key => <View key={key} style={styles.homeBenefit}><Ionicons name="checkmark-circle" size={19} color={C.green} /><Text style={styles.homeBody}>{t(key)}</Text></View>)}</View>
            <PrimaryButton label={t('home.about.button')} onPress={() => navigation.navigate('SearchListings')} />
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.why.title')} />
            <View style={styles.homeFeatureGrid}>{['discover','agents','visits','services','moving','organized'].map((key, index) => {
              const icons = ['search-outline','people-outline','calendar-outline','construct-outline','car-outline','albums-outline'];
              return <View key={key} style={styles.homeFeature}><View style={styles.homeFeatureIcon}><Ionicons name={icons[index] as any} size={21} color={C.primary} /></View><Text style={styles.homeFeatureTitle}>{t(`home.why.${key}.title`)}</Text><Text style={styles.homeFeatureBody}>{t(`home.why.${key}.body`)}</Text></View>;
            })}</View>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.how.title')} />
            {['discover','connect','choose','moveIn'].map((key, index) => <View key={key} style={styles.homeStep}><View style={styles.homeStepNumber}><Text style={styles.homeStepNumberText}>{index + 1}</Text></View><View style={{ flex: 1 }}><Text style={styles.homeFeatureTitle}>{t(`home.how.${key}.title`)}</Text><Text style={styles.homeBody}>{t(`home.how.${key}.body`)}</Text></View></View>)}
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.services.title')} action={t('home.services.all')} onPress={() => navigation.navigate('40_services_marketplace')} />
            <View style={styles.homeServiceGrid}>{services.map(service => <Pressable key={service.key} onPress={() => navigation.navigate(service.route, service.params)} style={styles.homeServiceCard}><View style={styles.homeServiceIcon}><Ionicons name={service.icon as any} size={22} color={C.primary} /></View><Text style={styles.homeServiceText}>{t(`home.service.${service.key}`)}</Text></Pressable>)}</View>
          </View>

          <LinearGradient colors={[C.navy, C.primary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.homeRadar}>
            <View style={styles.homeRadarMark}><Ionicons name="navigate" size={24} color={C.primary} /></View>
            <Text style={styles.homeRadarTitle}>{t('home.radar.title')}</Text>
            <Text style={styles.homeRadarBody}>{t('home.radar.body')}</Text>
            <Pressable style={styles.homeRadarButton} onPress={() => navigation.navigate('20_radar_request_form')}><Text style={styles.homeRadarButtonText}>{t('home.radar.button')}</Text></Pressable>
          </LinearGradient>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.locations.title')} />
            <Text style={styles.homeBody}>{t('home.locations.caption')}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeHorizontalList}>{locations.map(location => {
              const count = demoProperties.filter(property => property.city === location.name).length;
              return <Pressable key={location.name} onPress={() => navigation.navigate('SearchResults', { query: location.name })} style={styles.homeLocationCard}><Image source={location.image} style={styles.homeLocationImage} contentFit="cover" cachePolicy="memory-disk" transition={180} /><View style={styles.homeLocationShade}><Text style={styles.homeLocationName}>{location.name}</Text><Text style={styles.homeLocationCount}>{t('home.locations.count', { count })}</Text></View></Pressable>;
            })}</ScrollView>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.agents.title')} action={t('home.seeAll')} onPress={() => navigation.navigate('17_agent_profile')} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeHorizontalList}>{agents.map(agent => <View key={agent.name} style={styles.homeAgentCard}><Image source={agent.photo} style={styles.homeAgentPhoto} contentFit="cover" cachePolicy="memory-disk" transition={180} /><View style={styles.homeAgentVerified}><Ionicons name="shield-checkmark" size={13} color={C.green} /><Text style={styles.homeAgentVerifiedText}>{t('home.agents.demo')}</Text></View><Text style={styles.homeFeatureTitle}>{agent.name}</Text><Text style={styles.homeBody}>{agent.location} · {agent.specialty}</Text><View style={styles.homeAgentActions}><Pressable onPress={() => navigation.navigate('17_agent_profile')} style={styles.homeAgentButton}><Text style={styles.homeAgentButtonText}>{t('home.agents.profile')}</Text></Pressable><Pressable accessibilityLabel={t('home.agents.contact')} onPress={() => navigation.navigate('24_chat_conversation', { agent: agent.name })} style={styles.agentButton}><Ionicons name="chatbubble-outline" size={19} color={C.primary} /></Pressable></View></View>)}</ScrollView>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.latest.title')} action={t('home.seeAll')} onPress={() => navigation.navigate('SearchResults')} />
            <FlatList horizontal data={[...properties].reverse().slice(0, 6)} keyExtractor={item => `latest-${item.id}`} renderItem={({ item }) => <PropertyCard item={item} navigation={navigation} compact />} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeHorizontalList} />
            {localListings.length > 0 && <View style={styles.homeLocalListing}><Ionicons name="document-text-outline" size={20} color={C.primary} /><View style={{ flex: 1 }}><Text style={styles.homeFeatureTitle}>{t('home.latest.localDraft')}</Text><Text style={styles.homeBody}>{localListings[localListings.length - 1]}</Text></View><Pressable onPress={() => navigation.navigate('49_my_listings')}><Text style={styles.link}>{t('home.latest.manage')}</Text></Pressable></View>}
            <Text style={styles.homeDemoNote}>{t('home.demoPhoto')}</Text>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.testimonials.title')} />
            <Text style={styles.homeDemoNote}>{t('home.testimonials.disclaimer')}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeHorizontalList}>{['tenant','owner','agent'].map(key => <View key={key} style={styles.homeQuote}><Ionicons name="chatbox-ellipses-outline" size={21} color={C.primary} /><Text style={styles.homeQuoteText}>“{t(`home.testimonials.${key}.quote`)}”</Text><Text style={styles.homeFeatureTitle}>{t(`home.testimonials.${key}.name`)}</Text><Text style={styles.homeBody}>{t('home.testimonials.sample')}</Text></View>)}</ScrollView>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.community.title')} />
            <Text style={styles.homeBody}>{t('home.community.body')}</Text>
            <View style={styles.homeCommunityGrid}>{['tenant','owner','agent','provider'].map((role, index) => <Pressable key={role} style={styles.homeCommunityCard} onPress={() => navigation.navigate('Role', { selected: ['Chercheur de logement','Propriétaire','Agent immobilier','Prestataire de services'][index] })}><Ionicons name={['search-outline','home-outline','people-outline','construct-outline'][index] as any} size={22} color={C.primary} /><Text style={styles.homeFeatureTitle}>{t(`home.community.${role}`)}</Text><Text style={styles.link}>{t('home.community.join')}</Text></Pressable>)}</View>
          </View>

          <View style={styles.homeSection}>
            <SectionHeading title={t('home.faq.title')} />
            {faqs.map((key, index) => <Pressable key={key} onPress={() => setOpenFaq(openFaq === index ? null : index)} style={styles.homeFaq}><View style={styles.homeFaqQuestion}><Text style={styles.homeFeatureTitle}>{t(`home.faq.${key}.question`)}</Text><Ionicons name={openFaq === index ? 'chevron-up' : 'chevron-down'} size={19} color={C.primary} /></View>{openFaq === index && <Text style={styles.homeBody}>{t(`home.faq.${key}.answer`)}</Text>}</Pressable>)}
          </View>

          <LinearGradient colors={[C.primary, '#0B63E5']} style={styles.homeFinalCta}>
            <Text style={styles.homeFinalTitle}>{t('home.final.title')}</Text>
            <Text style={styles.homeRadarBody}>{t('home.final.body')}</Text>
            <View style={styles.homeHeroActions}><Pressable style={styles.homeHeroPrimary} onPress={() => navigation.navigate('SearchResults')}><Text style={styles.homeHeroPrimaryText}>{t('home.final.explore')}</Text></Pressable><Pressable style={styles.homeHeroSecondary} onPress={() => navigation.navigate('Role')}><Text style={styles.homeHeroSecondaryText}>{t('home.final.start')}</Text></Pressable></View>
          </LinearGradient>

          <View style={styles.homeFooter}>
            <View style={styles.homeBrand}><View style={styles.logoMark}><Ionicons name="home" size={18} color={C.primary} /></View><Text style={styles.logoText}>ImmoGo</Text></View>
            <Text style={styles.homeBody}>{t('home.footer.about')}</Text>
            <View style={styles.homeFooterColumns}>
              <View style={styles.homeFooterColumn}><Text style={styles.homeFooterTitle}>{t('home.footer.explore')}</Text><FooterLink label={t('home.category.apartment')} onPress={() => navigation.navigate('SearchResults', { type: 'Apartment', filters: { type: 'Apartment' } })} /><FooterLink label={t('home.category.house')} onPress={() => navigation.navigate('SearchResults', { type: 'House', filters: { type: 'House' } })} /><FooterLink label={t('home.locations.title')} onPress={() => navigation.navigate('SearchListings')} /></View>
              <View style={styles.homeFooterColumn}><Text style={styles.homeFooterTitle}>{t('home.footer.services')}</Text><FooterLink label={t('home.service.moving')} onPress={() => navigation.navigate('36_move_estimate')} /><FooterLink label={t('home.service.maintenance')} onPress={() => navigation.navigate('40_services_marketplace')} /><FooterLink label={t('home.service.care')} onPress={() => navigation.navigate('44_immogo_care')} /></View>
              <View style={styles.homeFooterColumn}><Text style={styles.homeFooterTitle}>{t('home.footer.account')}</Text><FooterLink label={t('login')} onPress={() => navigation.navigate('Login')} /><FooterLink label={t('profile')} onPress={() => navigation.navigate('immogo_profile')} /><FooterLink label={t('home.footer.help')} onPress={() => navigation.navigate('58_help_center')} /></View>
            </View>
            <View style={styles.homeFooterBottom}>
              <Pressable onPress={() => navigation.navigate('60_terms_privacy')}><Text style={styles.homeFooterLegal}>{t('home.footer.privacy')}</Text></Pressable>
              <Pressable onPress={() => navigation.navigate('60_terms_privacy')}><Text style={styles.homeFooterLegal}>{t('home.footer.terms')}</Text></Pressable>
              <Pressable onPress={() => void setLanguage(language === 'fr' ? 'en' : 'fr')}><Text style={styles.homeFooterLegal}>{language.toUpperCase()} · {t('home.changeLanguage')}</Text></Pressable>
            </View>
            <Text style={styles.homeCopyright}>{t('home.footer.copyright')}</Text>
          </View>
        </View>
      </ScrollView>
      <BottomNav navigation={navigation} active="Home" />
    </SafeAreaView>
  );
}

function SectionHeading({ title, action, onPress }: { title: string; action?: string; onPress?: () => void }) {
  return <View style={styles.sectionHeader}><Text style={styles.homeSectionTitle}>{title}</Text>{action && onPress && <Pressable onPress={onPress}><Text style={styles.link}>{action}</Text></Pressable>}</View>;
}

function FooterLink({ label, onPress }: { label: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={styles.homeFooterLink}><Text style={styles.homeBody}>{label}</Text><Ionicons name="chevron-forward" size={14} color={C.primary} /></Pressable>;
}

function BottomNav({ navigation, active }: { navigation: any; active: string }) {
  const tabs = [
    ['home', 'home', 'Home'], ['search', 'search', 'SearchListings'], ['construct', 'services', '40_services_marketplace'],
    ['chatbubble', 'messages', '23_chat_list'], ['person', 'profile', 'immogo_profile'],
  ] as const;
  return (
    <View style={styles.bottomNav}>
      {tabs.map(([icon, label, route]) => (
        <Pressable key={label} onPress={() => navigation.navigate(route as any)} style={[styles.navItem, active === route && styles.navItemActive]}>
          <Ionicons name={icon as any} size={21} color={active === route ? C.primary : C.text} />
          <Text style={[styles.navText, active === route && { color: C.primary }]}>{t(label)}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function SearchListings({ navigation }: any) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const types = [{ label: 'Appartement', value: 'Apartment' }, { label: 'Maison', value: 'House' }, { label: 'Villa', value: 'Villa' }, { label: 'Studio', value: 'Studio' }, { label: 'Terrain', value: 'Land' }];
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Rechercher" /><ScrollView contentContainerStyle={{ padding: 20 }}><View style={styles.searchBig}><Ionicons name="search" size={21} color={C.primary} /><TextInput value={query} onChangeText={setQuery} style={{ flex: 1, marginLeft: 8 }} placeholder="Ville, quartier ou logement" returnKeyType="search" onSubmitEditing={() => navigation.navigate('SearchResults', { query, type })} /></View><Text style={styles.sectionTitleSmall}>Type de bien</Text><View style={styles.chipRow}>{types.map(item => <Pressable key={item.value} onPress={() => setType(type === item.value ? '' : item.value)} style={[styles.chip, type === item.value && styles.chipActive]}><Text style={[styles.chipText, type === item.value && { color: '#fff' }]}>{item.label}</Text></Pressable>)}</View><Text style={styles.sectionTitleSmall}>Suggestions de localisation</Text><View style={styles.chipRow}>{['Douala','Yaoundé','Buea','Limbe','Kribi'].map(city => <Pressable key={city} onPress={() => setQuery(city)} style={styles.chip}><Text style={styles.chipText}>{city}</Text></Pressable>)}</View><View style={{ marginTop: 24 }}><PrimaryButton label="Voir les résultats" onPress={() => navigation.navigate('SearchResults', { query, type })} /></View></ScrollView></SafeAreaView>;
}

function SearchResults({ navigation, route }: any) {
  const [query, setQuery] = useState(route.params?.query || '');
  const [list, setList] = useState(properties);
  useEffect(() => {
    if (route.params?.query !== undefined) setQuery(String(route.params.query));
  }, [route.params?.query]);
  useEffect(() => {
    const text = query;
    const type = route.params?.filters?.type ?? route.params?.type;
    const transaction = route.params?.filters?.transaction ?? route.params?.transaction;
    const maxPrice = Number(route.params?.filters?.maxPrice) || undefined;
    const beds = Number(route.params?.filters?.beds) || undefined;
    setList(properties.filter(item => {
      const source = `${item.title} ${item.location} ${item.city} ${item.neighborhood}`.toLowerCase();
      const matchQuery = !text || source.includes(String(text).toLowerCase());
      const matchType = !type || item.type.toLowerCase() === String(type).toLowerCase();
      const matchTransaction = !transaction || item.transaction.toLowerCase() === String(transaction).toLowerCase();
      const matchPrice = !maxPrice || Number(String(item.price).replace(/[^\d]/g, '')) <= maxPrice;
      const matchBeds = !beds || item.beds >= beds;
      return matchQuery && matchType && matchTransaction && matchPrice && matchBeds;
    }));
  }, [route.params, query]);
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title={`Résultats (${list.length})`} /><View style={{ paddingHorizontal: 16, paddingBottom: 8 }}><View style={styles.searchRow}><View style={styles.searchBox}><Ionicons name="search" size={20} color="#727786" /><TextInput value={query} onChangeText={setQuery} placeholder="Ville ou quartier" style={{ flex: 1, marginLeft: 7 }} /></View><Pressable onPress={() => navigation.navigate('SearchFilters', { transaction: route.params?.filters?.transaction ?? route.params?.transaction, type: route.params?.filters?.type ?? route.params?.type, maxPrice: route.params?.filters?.maxPrice, beds: route.params?.filters?.beds, query })} style={styles.filterButtonSmall}><Ionicons name="options-outline" size={20} color={C.navy} /></Pressable><Pressable onPress={() => navigation.navigate('MapSearch')} style={styles.mapButton}><Ionicons name="map-outline" size={18} color="#fff" /><Text style={{ color: '#fff', fontWeight: '700' }}> Carte</Text></Pressable></View></View><FlatList data={list} keyExtractor={item => item.id} contentContainerStyle={{ padding: 16, gap: 16 }} ListEmptyComponent={<View style={styles.emptyState}><Ionicons name="search-outline" size={38} color={C.primary} /><Text style={styles.sectionTitleSmall}>Aucun logement trouvé</Text><Text style={styles.locationText}>Essayez de modifier votre recherche ou vos filtres.</Text><PrimaryButton label="Effacer les filtres" onPress={() => { setQuery(''); navigation.setParams({ query: '', type: undefined, filters: undefined, transaction: undefined }); }} /></View>} renderItem={({ item }) => <PropertyCard item={item} navigation={navigation} />} /></SafeAreaView>;
}

function SearchFilters({ navigation, route }: any) {
  const [rent, setRent] = useState(route.params?.transaction !== 'Buy');
  const [type, setType] = useState(route.params?.type || '');
  const [maxPrice, setMaxPrice] = useState(route.params?.maxPrice ? String(route.params.maxPrice) : '');
  const [beds, setBeds] = useState(route.params?.beds || 0);
  const [city, setCity] = useState(route.params?.query || '');
  const types = ['Apartment','House','Villa','Studio','Land'];
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Filtres" /><ScrollView contentContainerStyle={{ padding: 20 }}><View style={styles.segment}><Pressable onPress={() => setRent(true)} style={[styles.segmentItem, rent && styles.segmentActive]}><Text style={rent ? styles.segmentTextActive : styles.segmentText}>À louer</Text></Pressable><Pressable onPress={() => setRent(false)} style={[styles.segmentItem, !rent && styles.segmentActive]}><Text style={!rent ? styles.segmentTextActive : styles.segmentText}>À vendre</Text></Pressable></View><Text style={styles.fieldLabel}>Type de bien</Text><View style={styles.chipRow}>{types.map(item => <Pressable key={item} onPress={() => setType(type === item ? '' : item)} style={[styles.chip, type === item && styles.chipActive]}><Text style={[styles.chipText, type === item && { color: '#fff' }]}>{item}</Text></Pressable>)}</View><Text style={styles.fieldLabel}>Ville</Text><View style={styles.chipRow}>{['Douala','Yaoundé','Buea','Limbe'].map(item => <Pressable key={item} onPress={() => setCity(city === item ? '' : item)} style={[styles.chip, city === item && styles.chipActive]}><Text style={[styles.chipText, city === item && { color: '#fff' }]}>{item}</Text></Pressable>)}</View><Text style={styles.fieldLabel}>Budget maximum (FCFA)</Text><TextInput value={maxPrice} onChangeText={setMaxPrice} style={[styles.inputWrap, { paddingHorizontal: 12 }]} placeholder="Ex. 300000" keyboardType="number-pad" /><Text style={styles.fieldLabel}>Chambres minimum</Text><View style={styles.chipRow}>{[0,1,2,3,4].map(number => <Pressable key={number} onPress={() => setBeds(number)} style={[styles.chip, beds === number && styles.chipActive]}><Text style={[styles.chipText, beds === number && { color: '#fff' }]}>{number === 0 ? 'Toutes' : `${number}+`}</Text></Pressable>)}</View><View style={{ marginTop: 28, gap: 12 }}><PrimaryButton label="Appliquer les filtres" onPress={() => { navigation.navigate('SearchResults', { filters: { type, maxPrice, beds, city, transaction: rent ? 'Rent' : 'Buy' }, query: city }); }} /><PrimaryButton label="Réinitialiser" onPress={() => { setRent(true); setType(''); setMaxPrice(''); setBeds(0); setCity(''); }} secondary /></View></ScrollView></SafeAreaView>;
}

function MapSearch({ navigation }: any) {
  const [selected, setSelected] = useState(properties[0]);
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Carte · aperçu local" /><View style={{ flex: 1, backgroundColor: '#DCE8F1', alignItems: 'center', justifyContent: 'center' }}><Ionicons name="map" size={90} color="#99B9CF" /><Text style={styles.mapDisclaimer}>Carte illustrative · données locales de démonstration</Text>{properties.slice(0, 3).map((property,index)=><Pressable key={property.id} onPress={()=>setSelected(property)} style={[styles.mapPin,index===0?{top:'32%',left:'38%'}:index===1?{top:'48%',left:'58%'}:{top:'64%',left:'28%'},selected.id===property.id&&{backgroundColor:C.navy}]}><Text style={styles.mapPinText}>{Math.round(Number(property.price.replace(/[^\d]/g,''))/1000)}k</Text></Pressable>)}<Pressable style={styles.mapPreview} onPress={() => navigation.navigate('PropertyDetails',{propertyId:selected.id})}><Image source={selected.image} style={{ width: 84, height: 72, borderRadius: 10 }} /><View style={{ flex: 1, paddingHorizontal: 10 }}><Text style={styles.propertyTitle} numberOfLines={1}>{selected.title}</Text><Text style={styles.locationText}>{selected.location}</Text><Text style={styles.priceText}>{selected.price} FCFA</Text></View><Ionicons name="chevron-forward" size={20} color={C.primary}/></Pressable></View></SafeAreaView>;
}

function PropertyDetails({ navigation, route }: any) {
  const { favorites, toggleFavorite } = useLocal();
  const property = properties.find(item => item.id === route.params?.propertyId) || properties[0];
  const fav = favorites.includes(property.id);
  const gallery = [photos.living, photos.bedroom, photos.kitchen];
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Détails" /><ScrollView contentContainerStyle={{ paddingBottom: 90 }}><Pressable onPress={() => navigation.navigate('Gallery', { propertyId: property.id })} style={styles.detailImageWrap}><Image source={property.image} style={styles.detailImage} contentFit="cover" /><Pressable onPress={() => void toggleFavorite(property.id)} style={styles.detailFavorite}><Ionicons name={fav?'heart':'heart-outline'} size={21} color={fav?'#BA1A1A':C.navy} /></Pressable></Pressable><View style={{ padding: 20 }}><View style={styles.detailPriceRow}><Text style={styles.detailPrice}>{property.price} FCFA</Text><Pressable onPress={() => Share.share({ message: `${property.title}, ${property.location} — ${property.price} FCFA/mois` })} style={styles.agentButton}><Ionicons name="share-social-outline" size={20} color={C.primary} /></Pressable></View><Text style={styles.detailTitle}>{property.title}</Text><View style={styles.locationRow}><Ionicons name="location" size={16} color={C.primary} /><Text style={styles.locationText}> {property.location}</Text></View><View style={styles.detailSpecs}><View style={styles.detailSpec}><Ionicons name="bed-outline" size={22} color={C.primary}/><Text style={styles.detailSpecText}>{property.beds} chambres</Text></View><View style={styles.detailSpec}><Ionicons name="water-outline" size={22} color={C.primary}/><Text style={styles.detailSpecText}>{property.baths} douches</Text></View><View style={styles.detailSpec}><Ionicons name="resize-outline" size={22} color={C.primary}/><Text style={styles.detailSpecText}>{property.area}</Text></View></View><Text style={styles.sectionTitleSmall}>Description</Text><Text style={styles.description}>Logement de démonstration à {property.neighborhood}, {property.city}. Photographie stock illustrative, non associée à une annonce réelle.</Text><Text style={styles.sectionTitleSmall}>Contact agent</Text><View style={styles.agentRow}><Image source={photos.provider} style={styles.agentAvatar} /><View style={{ flex: 1 }}><Text style={styles.propertyTitle}>Jean-Pierre M.</Text><Text style={styles.locationText}>Agent de démonstration</Text></View><Pressable onPress={() => navigation.navigate('24_chat_conversation', { propertyId: property.id })} style={styles.agentButton}><Ionicons name="chatbubble-outline" size={20} color={C.primary}/></Pressable></View></View></ScrollView><View style={styles.detailBottom}><PrimaryButton label="Réserver une visite" onPress={() => navigation.navigate('25_book_a_visit', { propertyId: property.id })} /></View></SafeAreaView>;
}

function BookVisit({ navigation, route }: any) {
  const { addBooking } = useLocal();
  const [date, setDate] = useState('');
  const propertyId = route.params?.propertyId || properties[0].id;
  const property = properties.find(item => item.id === propertyId) || properties[0];
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Réserver une visite" /><View style={{ padding: 20, flex: 1 }}><Text style={styles.sectionTitle}>{property.title}</Text><Text style={styles.heroSub}>{property.location}</Text><Text style={[styles.fieldLabel, { marginTop: 24 }]}>Date de visite (AAAA-MM-JJ)</Text><TextInput value={date} onChangeText={setDate} style={styles.inputWrap} placeholder="2026-12-01" autoCapitalize="none" /><View style={{ marginTop: 'auto' }}><PrimaryButton label="Confirmer la visite" onPress={() => { const parsed = new Date(`${date}T00:00:00`); if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || parsed < new Date(new Date().toDateString())) { Alert.alert('Date invalide', 'Saisissez une date future valide au format AAAA-MM-JJ.'); return; } void addBooking(property.id, date).then(() => { Alert.alert('Visite enregistrée', 'Votre visite de démonstration a été ajoutée à Mes visites.'); navigation.navigate('26_my_visits'); }).catch(() => Alert.alert('Erreur', 'La visite ne peut pas être enregistrée sur cet appareil.')); }} /></View></View></SafeAreaView>;
}

function Visits({ navigation }: any) {
  const { bookings } = useLocal();
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Mes visites" /><ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>{bookings.length === 0 ? <View style={styles.emptyState}><Ionicons name="calendar-outline" size={40} color={C.primary} /><Text style={styles.sectionTitleSmall}>Aucune visite réservée</Text><PrimaryButton label="Rechercher un logement" onPress={() => navigation.navigate('SearchResults')} /></View> : bookings.map((booking, index) => { const p = properties.find(item => item.id === booking.propertyId); return <Pressable key={`${booking.propertyId}-${booking.date}-${index}`} onPress={() => navigation.navigate('PropertyDetails', { propertyId: booking.propertyId })} style={styles.choiceCard}><Ionicons name="calendar" size={22} color={C.primary} /><View style={{ marginLeft: 12, flex: 1 }}><Text style={styles.propertyTitle}>{p?.title || 'Visite'}</Text><Text style={styles.locationText}>{p?.location} · {booking.date}</Text></View></Pressable>; })}</ScrollView></SafeAreaView>;
}

function Favorites({ navigation }: any) {
  const { favorites } = useLocal();
  const savedProperties = properties.filter(property => favorites.includes(property.id));
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Favoris" /><FlatList data={savedProperties} keyExtractor={item => item.id} contentContainerStyle={{ padding: 16, gap: 14, flexGrow: 1 }} ListEmptyComponent={<View style={styles.emptyState}><Ionicons name="heart-outline" size={42} color={C.primary} /><Text style={styles.sectionTitleSmall}>Aucun favori pour le moment</Text><PrimaryButton label="Explorer les logements" onPress={() => navigation.navigate('SearchResults')} /></View>} renderItem={({ item }) => <PropertyCard item={item} navigation={navigation} />} /></SafeAreaView>;
}

function Gallery({ navigation }: any) {
  const images = [photos.living, photos.bedroom, photos.kitchen, photos.bathroom];
  const [index, setIndex] = useState(0);
  return <View style={styles.galleryPage}><Pressable onPress={() => navigation.goBack()} style={styles.galleryClose}><Ionicons name="close" size={24} color="#fff" /></Pressable><Image source={images[index]} style={styles.galleryImage} contentFit="contain" /><View style={styles.galleryControls}><Pressable onPress={() => setIndex(i => i === 0 ? images.length-1 : i-1)}><Ionicons name="chevron-back-circle" size={38} color="#fff" /></Pressable><Text style={styles.galleryCount}>{index+1} / {images.length}</Text><Pressable onPress={() => setIndex(i => i === images.length-1 ? 0 : i+1)}><Ionicons name="chevron-forward-circle" size={38} color="#fff" /></Pressable></View></View>;
}

function LanguageCity({ navigation }: any) {
  const { language, setLanguage } = useLocal();
  const [city, setCity] = useState('Douala');
  const cities = ['Douala', 'Yaoundé', 'Buea', 'Limbe', 'Kribi'];
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Langue et ville" /><View style={{ padding: 20, flex: 1 }}><Text style={styles.sectionTitle}>Langue</Text><View style={styles.chipRow}><Pressable onPress={() => void setLanguage('fr')} style={[styles.chip, language === 'fr' && styles.chipActive]}><Text style={[styles.chipText, language === 'fr' && { color: '#fff' }]}>Français</Text></Pressable><Pressable onPress={() => void setLanguage('en')} style={[styles.chip, language === 'en' && styles.chipActive]}><Text style={[styles.chipText, language === 'en' && { color: '#fff' }]}>English</Text></Pressable></View><Text style={[styles.sectionTitle, { marginTop: 26 }]}>Ville principale</Text>{cities.map(item => <Pressable key={item} onPress={() => setCity(item)} style={[styles.choiceCard, city === item && styles.choiceSelected]}><Ionicons name="location-outline" size={20} color={C.primary} /><Text style={[styles.choiceText, { marginLeft: 10 }]}>{item}</Text><Ionicons name={city === item ? 'radio-button-on' : 'radio-button-off'} size={20} color={C.primary} /></Pressable>)}<View style={{ marginTop: 'auto' }}><PrimaryButton label="Enregistrer" onPress={() => void writeJson('city', city).then(ok => { if (ok) { Alert.alert('Préférences enregistrées', `${city} · ${language.toUpperCase()}`); if (navigation.getState().routes[navigation.getState().index]?.params?.fromSignup) navigation.navigate('ProfileSetup'); else navigation.goBack(); } else Alert.alert('Erreur', 'Les préférences ne sont pas enregistrées.'); })} /></View></View></SafeAreaView>;
}

function ForgotPassword({ navigation }: any) {
  const [identity, setIdentity] = useState('');
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Récupération du compte" /><View style={{ padding: 20 }}><Text style={styles.sectionTitle}>Réinitialiser le mot de passe</Text><Text style={styles.heroSub}>Saisissez l’email utilisé pour créer votre compte de démonstration.</Text><View style={{ height: 24 }} /><InputField label="Email" placeholder="nom@exemple.com" value={identity} onChangeText={setIdentity} keyboardType="email-address" /><PrimaryButton label="Continuer" onPress={() => { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identity)) { Alert.alert('Email invalide', 'Saisissez un email valide.'); return; } navigation.navigate('OTP', { email: identity, recovery: true }); }} /></View></SafeAreaView>;
}

function ResetPassword({ navigation }: any) {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Nouveau mot de passe" /><View style={{ padding: 20 }}><Text style={styles.sectionTitle}>Choisissez un nouveau mot de passe</Text><InputField label="Nouveau mot de passe" placeholder="6 caractères minimum" value={password} onChangeText={setPassword} secure /><InputField label="Confirmer le mot de passe" placeholder="Répétez le mot de passe" value={confirmation} onChangeText={setConfirmation} secure /><PrimaryButton label="Enregistrer" onPress={() => { if (password.length < 6 || password !== confirmation) { Alert.alert('Mot de passe invalide', 'Utilisez au moins 6 caractères et vérifiez la confirmation.'); return; } Alert.alert('Mot de passe modifié', 'Le prototype ne stocke pas de mot de passe. Vous pouvez vous reconnecter en mode démo.', [{ text: 'OK', onPress: () => navigation.navigate('Login') }]); }} /></View></SafeAreaView>;
}

function ProfileSetup({ navigation }: any) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Mon profil" /><ScrollView contentContainerStyle={{ padding: 20 }}><Text style={styles.sectionTitle}>Informations personnelles</Text><InputField label="Nom complet" placeholder="Votre nom" value={name} onChangeText={setName} /><InputField label="Téléphone" placeholder="+237 6XX XXX XXX" value={phone} onChangeText={setPhone} keyboardType="phone-pad" /><PrimaryButton label="Enregistrer le profil" onPress={() => { if (!name.trim() || phone.trim().length < 8) { Alert.alert('Informations requises', 'Saisissez votre nom et un numéro valide.'); return; }   void writeJson('demo_profile', { name, phone }).then(ok => { if (ok) { Alert.alert('Profil enregistré', 'Vos données de profil sont conservées sur cet appareil.'); navigation.navigate('Home'); } else Alert.alert('Erreur', 'Le profil ne peut pas être enregistré.'); }); }} /><Pressable style={[styles.choiceCard, { marginTop: 16 }]} onPress={() => navigation.navigate('56_profile_settings')}><Ionicons name="settings-outline" size={19} color={C.primary} /><Text style={styles.choiceText}>Paramètres du compte</Text><Ionicons name="chevron-forward" size={18} color={C.text} /></Pressable></ScrollView></SafeAreaView>;
}

function Biometric({ navigation }: any) {
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Vérification biométrique" /><View style={[styles.center, { padding: 24 }]}><Ionicons name="finger-print-outline" size={76} color={C.primary} /><Text style={[styles.sectionTitle, { textAlign: 'center', marginTop: 18 }]}>Biométrie facultative</Text><Text style={styles.heroSub}>L’authentification biométrique native n’est pas configurée dans cette version. Aucune vérification ne sera simulée.</Text><View style={{ width: '100%', gap: 12, marginTop: 26 }}><PrimaryButton label="Continuer sans biométrie" onPress={() => navigation.navigate('Verification')} /><PrimaryButton label="Annuler" secondary onPress={() => navigation.goBack()} /></View></View></SafeAreaView>;
}

function Verification({ navigation }: any) {
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Centre de vérification" /><View style={{ padding: 20, flex: 1 }}><Text style={styles.sectionTitle}>Vérification du compte</Text><Text style={styles.heroSub}>La vérification officielle et le téléversement sécurisé ne sont pas actifs en mode prototype.</Text><View style={[styles.choiceCard, { marginTop: 22 }]}><Ionicons name="id-card-outline" size={24} color={C.primary} /><Text style={styles.choiceText}>Pièce d’identité · Non soumise</Text></View><View style={[styles.choiceCard, { marginTop: 8 }]}><Ionicons name="home-outline" size={24} color={C.primary} /><Text style={styles.choiceText}>Justificatif · Non soumis</Text></View><View style={{ marginTop: 'auto' }}><PrimaryButton label="Continuer vers les logements" onPress={() => navigation.navigate('Home')} /></View></View></SafeAreaView>;
}

function SearchAlerts({ navigation }: any) {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => { void readJson<boolean>('search_alerts_enabled', true).then(setEnabled); }, []);
  const toggle = () => { const next = !enabled; void writeJson('search_alerts_enabled', next).then(ok => { if (ok) setEnabled(next); else Alert.alert('Erreur', 'Le réglage ne peut pas être enregistré.'); }); };
  return <SafeAreaView style={styles.page}><Header navigation={navigation} title="Alertes de recherche" /><View style={{ padding: 20 }}><Text style={styles.sectionTitle}>Vos alertes</Text><Pressable onPress={toggle} style={styles.choiceCard}><Ionicons name="notifications-outline" size={22} color={C.primary} /><Text style={styles.choiceText}>Nouveaux logements à Douala</Text><Ionicons name={enabled ? 'notifications' : 'notifications-off'} size={24} color={enabled ? C.primary : C.text} /></Pressable><Text style={[styles.heroSub, { textAlign: 'left', marginTop: 10 }]}>Les notifications sont simulées localement. État : {enabled ? 'activé' : 'désactivé'}.</Text><View style={{ marginTop: 20 }}><PrimaryButton label="Modifier les critères" onPress={() => navigation.navigate('SearchFilters')} /></View></View></SafeAreaView>;
}

const designedRoutes = [
  '01_splash_screen_neumorphic','01_02_splash_welcome','02_onboarding_1_trouvez_votre_logement',
  '02_welcome_screen_neumorphic','03_login_screen_neumorphic','03_onboarding_2_paiements_services',
  '03_05_authentication_otp','04_onboarding_3_radar_mise_en_relation','04_role_selection',
  '04_role_selection_neumorphic','05_language_and_city_selection','05_otp_verification',
  '05_otp_verification_neumorphic','06_reset_password','06_reset_password_neumorphic','10_profile_setup',
  '13_14_radar_request_search','16_chat_agent_messaging','17_agent_profile','18_favorites_and_saved_searches',
  '19_search_alerts','19_search_alerts_neumorphic','20_radar_request_form','21_radar_live_matching',
  '22_agent_matches','22_agent_matches_neumorphic','22_23_moving_live_tracking','23_chat_list',
  '24_chat_conversation','25_book_a_visit','26_my_visits','27_landlord_care_immogo_care',
  '27_payment_summary','27_payment_summary_neumorphic','28_choose_payment_method','28_choose_payment_method_neumorphic',
  '29_agent_dashboard','29_payment_pin_confirmation','29_payment_pin_confirmation_neumorphic',
  '30_add_listing_identity_verification','30_payment_success_receipt','30_payment_success_receipt_neumorphic',
  '31_transaction_history','31_transaction_history_neumorphic','32_report_a_listing','32_report_a_listing_neumorphic',
  '33_verification_center','33_verification_center_neumorphic','34_biometric_face_verification','34_biometric_face_verification_neumorphic',
  '35_neighborhood_price_index','35_neighborhood_price_index_neumorphic','36_move_estimate','36_move_estimate_neumorphic',
  '37_move_team_matching','37_move_team_matching_neumorphic','38_move_live_tracking','38_move_live_tracking_neumorphic',
  '39_move_history_and_rating','39_move_history_and_rating_neumorphic','40_services_marketplace','40_services_marketplace_neumorphic',
  '41_service_request','41_service_request_neumorphic','42_provider_profile','42_provider_profile_neumorphic',
  '43_my_service_bookings','43_my_service_bookings_neumorphic','44_immogo_care','44_immogo_care_neumorphic',
  '45_insurance_offers','45_insurance_offers_neumorphic','46_financing_application','46_financing_application_neumorphic',
  '47_agent_dashboard','47_agent_dashboard_neumorphic','48_add_edit_listing','48_add_edit_listing_neumorphic',
  '49_my_listings','49_my_listings_neumorphic','50_leads_inbox','50_leads_inbox_neumorphic',
  '51_subscription_plans','51_subscription_plans_neumorphic','52_earnings_commissions','52_earnings_commissions_neumorphic',
  '53_provider_dashboard','53_provider_dashboard_neumorphic','54_job_request_details','54_job_request_details_neumorphic',
  '55_notifications','56_profile_settings','57_payment_methods','58_help_center','59_contact_support',
  '60_terms_privacy','61_referral_loyalty','62_educational_content','70_no_connection_offline_state_neumorphic',
  '71_mobile_money_gateway_timeout_neumorphic','72_empty_search_results_suggestions_neumorphic',
  '73_scheduled_maintenance_notice_neumorphic','74_document_verification_pending_neumorphic',
  'immogo','immogo_home','immogo_home_aline','immogo_map_search','immogo_profile','immogo_search_listings',
  'immogo_search_results','immogo_services_bookings','immogo_splash_loading','immogo_splash_to_welcome_shimmer_haptic_audio',
  'immogo_splash_to_welcome_transition','photo_gallery_viewer','property_details','search_filters'
];

export default function App() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<{ propertyId: string; date: string }[]>([]);
  const [language, updateLanguage] = useState<'en' | 'fr'>('fr');
  const [storageReady, setStorageReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      readJson<string[]>('favorites', []),
      readJson<{ propertyId: string; date: string }[]>('visits', []),
      readJson<'en' | 'fr'>('language', 'fr'),
      readJson<{ loggedIn?: boolean }>('demo_session', {}),
    ]).then(([storedFavorites, storedBookings, storedLanguage, session]) => {
      if (!active) return;
      setFavorites(storedFavorites);
      setBookings(storedBookings);
      updateLanguage(storedLanguage);
      setLocaleLanguage(storedLanguage);
      setHasSession(session.loggedIn === true);
      setStorageReady(true);
    });
    return () => { active = false; };
  }, []);

  const toggleFavorite = async (id: string) => {
    const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    if (await writeJson('favorites', next)) setFavorites(next);
    else Alert.alert('Storage error', 'Could not save your favorite on this device.');
  };

  const addBooking = async (propertyId: string, date: string) => {
    const next = [...bookings, { propertyId, date }];
    if (await writeJson('visits', next)) setBookings(next);
    else throw new Error('Could not save the visit locally.');
  };

  const localSetLanguage = async (next: 'en' | 'fr') => {
    if (await writeJson('language', next)) { updateLanguage(next); setLocaleLanguage(next); }
    else Alert.alert('Storage error', 'Could not save your language preference.');
  };

  const localResetDemo = async () => {
    const success = await resetDemoData();
    if (success) {
      setFavorites([]);
      setBookings([]);
      updateLanguage('fr');
      setLocaleLanguage('fr');
    }
    return success;
  };

  const localLogout = () => writeJson('demo_session', { loggedIn: false });

  const localState: AppLocalState = { favorites, bookings, language, toggleFavorite, addBooking, setLanguage: localSetLanguage };

  return (
    <SafeAreaProvider>
      <LocalContext.Provider value={localState}>
      {storageReady && <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }} initialRouteName={hasSession ? 'Home' : 'Splash'}>
          <Stack.Screen name="Splash" component={Splash} />
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="Onboarding1" children={props => <Onboarding {...props} step={1} />} />
          <Stack.Screen name="Onboarding2" children={props => <Onboarding {...props} step={2} />} />
          <Stack.Screen name="Onboarding3" children={props => <Onboarding {...props} step={3} />} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Role" children={props => <ChoiceScreen {...props} title="Choisissez votre rôle" choices={['Chercheur de logement','Agent immobilier','Propriétaire','Prestataire de services']} />} />
          <Stack.Screen name="Registration" component={Registration} />
          <Stack.Screen name="OTP" component={OTP} />
          <Stack.Screen name="LanguageCity" children={props => <LanguageCity {...props} />} />
          <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
          <Stack.Screen name="ResetPassword" component={ResetPassword} />
          <Stack.Screen name="ProfileSetup" component={ProfileSetup} />
          <Stack.Screen name="Biometric" component={Biometric} />
          <Stack.Screen name="Verification" component={Verification} />
          <Stack.Screen name="SearchListings" component={SearchListings} />
          <Stack.Screen name="SearchResults" component={SearchResults} />
          <Stack.Screen name="SearchFilters" component={SearchFilters} />
          <Stack.Screen name="MapSearch" component={MapSearch} />
          <Stack.Screen name="PropertyDetails" component={PropertyDetails} />
          <Stack.Screen name="Gallery" component={Gallery} />
          <Stack.Screen name="Favorites" component={Favorites} />
          <Stack.Screen name="SearchAlerts" component={SearchAlerts} />
          <Stack.Screen name="Home" component={Home} />
          {designedRoutes.map(routeName => (
            <Stack.Screen
              key={routeName}
              name={routeName as never}
              children={props => (
                routeName === '05_language_and_city_selection'
                  ? <LanguageCity {...props} />
                  : routeName === '25_book_a_visit'
                  ? <BookVisit {...props} />
                  : routeName === '26_my_visits'
                    ? <Visits {...props} />
                    : routeName === '18_favorites_and_saved_searches'
                      ? <Favorites {...props} />
                      : <DesignScreen
                  {...props}
                  route={{ ...props.route, params: { title: routeName.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) } }}
                  onSetLanguage={(language: 'en' | 'fr') => localSetLanguage(language)}
                  onLogout={localLogout}
                  onResetDemo={localResetDemo}
                />
              )}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>}
      </LocalContext.Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page:{flex:1,backgroundColor:C.pale}, center:{flex:1,alignItems:'center',justifyContent:'center'},
  header:{height:64,paddingHorizontal:16,flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:C.pale},
  headerTitle:{fontSize:17,fontWeight:'700',color:C.navy}, iconButton:{width:42,height:42,borderRadius:21,backgroundColor:'#fff',alignItems:'center',justifyContent:'center',shadowColor:C.navy,shadowOpacity:.06,shadowRadius:8,elevation:2},
  logoRow:{flexDirection:'row',alignItems:'center'}, logoMark:{width:34,height:34,borderRadius:10,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'}, logoText:{fontSize:21,fontWeight:'800',color:C.primary,marginLeft:7},
  splashMark:{width:112,height:112,borderRadius:56,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center',shadowColor:C.primary,shadowOpacity:.12,shadowRadius:20}, splashTitle:{fontSize:34,fontWeight:'800',color:C.primary,marginTop:16}, splashSub:{fontSize:12,fontWeight:'700',letterSpacing:3,color:C.text,marginTop:4},
  languageRow:{flexDirection:'row',justifyContent:'flex-end',paddingHorizontal:20,gap:6,marginBottom:8}, lang:{width:44,height:36,borderRadius:18,alignItems:'center',justifyContent:'center',backgroundColor:'#fff'}, langActive:{backgroundColor:C.primary}, langText:{color:C.navy,fontWeight:'700'},langTextActive:{color:'#fff',fontWeight:'700'},
  welcomeImageWrap:{height:260,borderRadius:18,overflow:'hidden'}, welcomeImage:{width:'100%',height:'100%'}, verifiedOverlay:{position:'absolute',top:12,left:12,backgroundColor:'rgba(255,255,255,.95)',borderRadius:18,paddingHorizontal:10,paddingVertical:7,flexDirection:'row',alignItems:'center'},verifiedText:{color:C.navy,fontSize:11,fontWeight:'800'},
  tag:{backgroundColor:'#E1EBFF',borderRadius:16,paddingHorizontal:10,paddingVertical:6,marginBottom:12}, tagText:{color:C.primary,fontSize:10,fontWeight:'800'}, heroTitle:{fontSize:26,fontWeight:'800',color:C.navy,textAlign:'center',lineHeight:34},heroSub:{fontSize:14,color:C.text,textAlign:'center',lineHeight:21,marginTop:8},
  primaryButton:{height:54,borderRadius:27,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'}, primaryButtonText:{color:'#fff',fontSize:16,fontWeight:'800'}, secondaryButton:{backgroundColor:'#E9EEF7'}, onboardingImage:{width:'100%',height:330,borderRadius:24,overflow:'hidden',marginTop:10},
  pagination:{flexDirection:'row',gap:7,marginTop:18},dot:{width:8,height:8,borderRadius:4,backgroundColor:'#CDD7EA'},dotActive:{width:24,backgroundColor:C.primary},bottomActions:{position:'absolute',left:20,right:20,bottom:20,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},skipText:{color:C.text,fontWeight:'700'},
  fieldLabel:{fontSize:13,fontWeight:'700',color:C.navy,marginBottom:7},inputWrap:{height:52,borderRadius:12,backgroundColor:'#fff',borderWidth:1,borderColor:'#D9E0EC',paddingHorizontal:14,flexDirection:'row',alignItems:'center'},input:{flex:1,color:C.navy}, link:{color:C.primary,fontWeight:'800'},centerText:{textAlign:'center',color:C.text},sectionTitle:{fontSize:24,fontWeight:'800',color:C.navy,marginBottom:8},otpInput:{height:70,backgroundColor:'#fff',borderRadius:16,borderWidth:1,borderColor:'#C9D5EA',fontSize:28,fontWeight:'800',letterSpacing:14,textAlign:'center',marginVertical:24},
  choiceCard:{height:68,borderRadius:16,backgroundColor:'#fff',borderWidth:1,borderColor:'#E1E5EC',marginBottom:10,paddingHorizontal:14,flexDirection:'row',alignItems:'center'},choiceSelected:{borderColor:C.primary,backgroundColor:'#F3F7FF'},choiceIcon:{width:42,height:42,borderRadius:21,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},choiceText:{flex:1,fontSize:14,fontWeight:'700',color:C.navy,marginLeft:10},
  locationSelector:{height:46,borderRadius:23,backgroundColor:'#EDF1F8',paddingHorizontal:14,flexDirection:'row',alignItems:'center',alignSelf:'flex-start'},locationSelectorText:{color:C.navy,fontWeight:'700'},searchRow:{flexDirection:'row',gap:8,alignItems:'center'},searchBox:{flex:1,height:52,borderRadius:16,backgroundColor:'#EDF1F8',flexDirection:'row',alignItems:'center',paddingHorizontal:14},searchPlaceholder:{color:'#727786',fontSize:13},filterButton:{width:52,height:52,borderRadius:16,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'},filterButtonSmall:{width:44,height:44,borderRadius:22,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},mapButton:{height:44,borderRadius:22,backgroundColor:C.primary,paddingHorizontal:12,flexDirection:'row',alignItems:'center'},
  shortcutRow:{flexDirection:'row',justifyContent:'space-between',paddingVertical:4},shortcut:{alignItems:'center',width:72},shortcutIcon:{width:58,height:58,borderRadius:16,backgroundColor:'#DAE6FF',alignItems:'center',justifyContent:'center'},shortcutText:{fontSize:12,fontWeight:'700',color:C.navy,marginTop:7},
  offerCard:{height:190,borderRadius:20,overflow:'hidden',padding:18,flexDirection:'row',alignItems:'center'},offerPill:{backgroundColor:'rgba(255,255,255,.18)',borderRadius:14,paddingHorizontal:9,paddingVertical:5,alignSelf:'flex-start'},offerPillText:{color:'#fff',fontSize:9,fontWeight:'800'},offerTitle:{fontSize:22,fontWeight:'800',color:'#fff',marginTop:10,maxWidth:220},offerSub:{fontSize:12,color:'#E8ECFF',marginTop:5,maxWidth:230},offerButton:{height:38,borderRadius:19,backgroundColor:'#fff',paddingHorizontal:16,alignItems:'center',justifyContent:'center',alignSelf:'flex-start',marginTop:12},offerButtonText:{color:C.primary,fontWeight:'800'},
  sectionHeader:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:6},sectionTitleSmall:{fontSize:19,fontWeight:'800',color:C.navy,marginVertical:12},
  propertyCard:{borderRadius:18,backgroundColor:'#fff',overflow:'hidden',shadowColor:C.navy,shadowOpacity:.08,shadowRadius:12,elevation:3},propertyImageWrap:{height:210},propertyImage:{width:'100%',height:'100%'},verifiedBadge:{position:'absolute',top:12,left:12,backgroundColor:'rgba(255,255,255,.95)',borderRadius:15,paddingHorizontal:9,paddingVertical:6,flexDirection:'row',alignItems:'center'},verifiedBadgeText:{color:C.primary,fontSize:10,fontWeight:'800'},favoriteButton:{position:'absolute',top:12,right:12,width:36,height:36,borderRadius:18,backgroundColor:'rgba(255,255,255,.9)',alignItems:'center',justifyContent:'center'},priceTag:{position:'absolute',bottom:12,left:12,backgroundColor:'rgba(255,255,255,.95)',borderRadius:12,paddingHorizontal:10,paddingVertical:7},priceText:{color:C.primary,fontSize:17,fontWeight:'800'},priceUnit:{color:C.text,fontSize:11},propertyTitle:{fontSize:17,fontWeight:'800',color:C.navy},locationRow:{flexDirection:'row',alignItems:'center',marginTop:5},locationText:{fontSize:12,color:C.text},specRow:{flexDirection:'row',gap:16,marginTop:12},spec:{fontSize:12,fontWeight:'700',color:C.navy},
  serviceRow:{flexDirection:'row',gap:10},serviceCard:{flex:1,height:118,borderRadius:16,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},serviceIcon:{width:46,height:46,borderRadius:23,backgroundColor:'#DAE6FF',alignItems:'center',justifyContent:'center'},serviceText:{fontSize:12,fontWeight:'700',color:C.navy,marginTop:8},
  bottomNav:{position:'absolute',left:0,right:0,bottom:0,height:78,backgroundColor:'rgba(255,255,255,.97)',flexDirection:'row',justifyContent:'space-around',alignItems:'center',borderTopWidth:1,borderTopColor:'#EDF0F5'},navItem:{width:62,height:58,borderRadius:16,alignItems:'center',justifyContent:'center'},navItemActive:{backgroundColor:'#E1EBFF'},navText:{fontSize:10,fontWeight:'700',color:C.text,marginTop:3},
  searchBig:{height:52,borderRadius:16,backgroundColor:'#fff',borderWidth:1,borderColor:'#D9E0EC',paddingHorizontal:14,flexDirection:'row',alignItems:'center',marginBottom:18},chipRow:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{paddingHorizontal:14,height:38,borderRadius:19,backgroundColor:'#EDF1F8',alignItems:'center',justifyContent:'center'},chipActive:{backgroundColor:C.primary},chipText:{fontSize:12,fontWeight:'700',color:C.navy},
  segment:{height:50,borderRadius:25,backgroundColor:'#EDF1F8',padding:4,flexDirection:'row',marginBottom:20},segmentItem:{flex:1,borderRadius:21,alignItems:'center',justifyContent:'center'},segmentActive:{backgroundColor:C.primary},segmentText:{fontWeight:'700',color:C.text},segmentTextActive:{fontWeight:'800',color:'#fff'},
  mapPin:{position:'absolute',width:54,height:30,borderRadius:15,backgroundColor:C.primary,alignItems:'center',justifyContent:'center',shadowColor:'#000',shadowOpacity:.15,shadowRadius:5},mapPinText:{color:'#fff',fontSize:11,fontWeight:'800'},mapDisclaimer:{position:'absolute',top:20,left:20,right:20,textAlign:'center',color:C.text,fontSize:12,fontWeight:'700'},mapPreview:{position:'absolute',left:16,right:16,bottom:16,height:96,borderRadius:16,backgroundColor:'#fff',padding:12,flexDirection:'row',alignItems:'center'},
  emptyState:{flexGrow:1,alignItems:'center',justifyContent:'center',gap:10,padding:24},
  detailImageWrap:{height:300},detailImage:{width:'100%',height:'100%'},detailFavorite:{position:'absolute',top:12,right:16,width:42,height:42,borderRadius:21,backgroundColor:'rgba(255,255,255,.92)',alignItems:'center',justifyContent:'center'},detailPriceRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},detailPrice:{fontSize:24,fontWeight:'800',color:C.primary},detailTitle:{fontSize:20,fontWeight:'800',color:C.navy,marginTop:12},detailSpecs:{flexDirection:'row',gap:8,marginTop:18},detailSpec:{flex:1,height:82,borderRadius:14,backgroundColor:'#EDF1F8',alignItems:'center',justifyContent:'center'},detailSpecText:{fontSize:11,fontWeight:'700',color:C.navy,marginTop:6},description:{fontSize:13,color:C.text,lineHeight:20},agentRow:{height:76,borderRadius:16,backgroundColor:'#fff',padding:10,flexDirection:'row',alignItems:'center'},agentAvatar:{width:56,height:56,borderRadius:28},agentButton:{width:42,height:42,borderRadius:21,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},detailBottom:{position:'absolute',left:0,right:0,bottom:0,padding:16,paddingBottom:20,backgroundColor:'rgba(247,249,255,.96)'},
  galleryPage:{flex:1,backgroundColor:'#111',alignItems:'center',justifyContent:'center'},galleryImage:{width:'100%',height:'75%'},galleryClose:{position:'absolute',top:50,right:20,zIndex:2,width:44,height:44,borderRadius:22,backgroundColor:'rgba(0,0,0,.5)',alignItems:'center',justifyContent:'center'},galleryControls:{position:'absolute',bottom:70,left:20,right:20,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},galleryCount:{color:'#fff',fontSize:16,fontWeight:'800'},
  homeScroll:{paddingBottom:112},homeHeader:{minHeight:70,paddingHorizontal:16,paddingTop:6,flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:C.pale},homeBrand:{flexDirection:'row',alignItems:'center',gap:9},homeGreeting:{fontSize:11,color:C.text,marginTop:1},homeHeaderActions:{flexDirection:'row',alignItems:'center',gap:7},languageToggle:{height:34,minWidth:42,paddingHorizontal:8,borderRadius:17,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},languageToggleText:{fontSize:11,fontWeight:'800',color:C.primary},homeAvatar:{width:38,height:38,borderRadius:19,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'},
  homeContent:{paddingHorizontal:16,paddingTop:6,gap:20},homeLocation:{height:36,alignSelf:'flex-start',paddingHorizontal:12,borderRadius:18,backgroundColor:'#EDF1F8',flexDirection:'row',alignItems:'center',gap:6},homeLocationText:{fontSize:12,fontWeight:'700',color:C.navy},
  homeHero:{height:300,borderRadius:22,overflow:'hidden',backgroundColor:C.surface},homeHeroImage:{width:'100%',height:'100%'},homeHeroShade:{position:'absolute',left:0,right:0,bottom:0,minHeight:170,justifyContent:'flex-end',padding:18},homeHeroTitle:{fontSize:27,fontWeight:'800',lineHeight:33,color:'#fff',maxWidth:330},homeHeroBody:{fontSize:13,lineHeight:19,color:'#F1F4FC',marginTop:7,maxWidth:340},homeHeroActions:{flexDirection:'row',gap:9,marginTop:13,flexWrap:'wrap'},homeHeroPrimary:{minHeight:42,paddingHorizontal:15,borderRadius:21,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},homeHeroPrimaryText:{fontSize:12,fontWeight:'800',color:C.primary},homeHeroSecondary:{minHeight:42,paddingHorizontal:15,borderRadius:21,borderWidth:1,borderColor:'rgba(255,255,255,.8)',alignItems:'center',justifyContent:'center'},homeHeroSecondaryText:{fontSize:12,fontWeight:'800',color:'#fff'},
  homeSection:{gap:10},homeSectionTitle:{fontSize:20,fontWeight:'800',lineHeight:27,color:C.navy,flexShrink:1},homeBody:{fontSize:13,lineHeight:20,color:C.text},homeSearchInput:{flex:1,marginLeft:8,color:C.navy},homeChoiceRow:{flexDirection:'row',backgroundColor:'#EDF1F8',padding:4,borderRadius:24},homeChoice:{flex:1,height:40,borderRadius:20,alignItems:'center',justifyContent:'center'},homeChoiceActive:{backgroundColor:C.primary},homeChoiceText:{fontSize:13,fontWeight:'700',color:C.text},homeChoiceTextActive:{color:'#fff'},homeChipList:{gap:8,paddingVertical:2},homeSearchAction:{flex:1,flexDirection:'row',gap:5},homeActiveChipText:{color:'#fff'},
  homeCategoryGrid:{flexDirection:'row',flexWrap:'wrap',gap:10},homeCategoryCard:{width:'31%',minHeight:106,borderRadius:17,padding:12,backgroundColor:'#fff',alignItems:'center',justifyContent:'center',gap:8,shadowColor:C.navy,shadowOpacity:.04,shadowRadius:8,elevation:1},homeCategoryIcon:{width:44,height:44,borderRadius:14,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},homeCategoryText:{fontSize:11,fontWeight:'700',color:C.navy,textAlign:'center'},homeHorizontalList:{gap:12,paddingVertical:3,paddingRight:4},
  homeAboutImage:{width:'100%',height:190,borderRadius:18,backgroundColor:C.surface},homeEyebrow:{fontSize:12,fontWeight:'800',color:C.primary,marginTop:2},homeBenefits:{gap:7,marginVertical:3},homeBenefit:{flexDirection:'row',alignItems:'center',gap:8},
  homeFeatureGrid:{flexDirection:'row',flexWrap:'wrap',gap:10},homeFeature:{width:'48%',minHeight:142,borderRadius:16,backgroundColor:'#fff',padding:14,justifyContent:'center',gap:5},homeFeatureIcon:{width:40,height:40,borderRadius:13,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center',marginBottom:3},homeFeatureTitle:{fontSize:13,fontWeight:'800',color:C.navy},homeFeatureBody:{fontSize:11,lineHeight:16,color:C.text},
  homeStep:{minHeight:72,flexDirection:'row',alignItems:'center',gap:13,paddingVertical:8},homeStepNumber:{width:38,height:38,borderRadius:19,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},homeStepNumberText:{fontSize:15,fontWeight:'800',color:C.primary},
  homeServiceGrid:{flexDirection:'row',flexWrap:'wrap',gap:9},homeServiceCard:{width:'31.5%',minHeight:105,backgroundColor:'#fff',borderRadius:15,padding:10,alignItems:'center',justifyContent:'center',gap:8},homeServiceIcon:{width:42,height:42,borderRadius:14,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},homeServiceText:{fontSize:10,fontWeight:'700',color:C.navy,textAlign:'center'},
  homeRadar:{borderRadius:21,padding:20,overflow:'hidden',gap:8},homeRadarMark:{width:48,height:48,borderRadius:16,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},homeRadarTitle:{fontSize:22,fontWeight:'800',lineHeight:28,color:'#fff'},homeRadarBody:{fontSize:13,lineHeight:19,color:'#E8ECFF'},homeRadarButton:{alignSelf:'flex-start',minHeight:42,paddingHorizontal:16,borderRadius:21,backgroundColor:'#fff',alignItems:'center',justifyContent:'center',marginTop:4},homeRadarButtonText:{fontSize:12,fontWeight:'800',color:C.primary},
  homeLocationCard:{width:190,height:150,borderRadius:17,overflow:'hidden',backgroundColor:C.surface},homeLocationImage:{width:'100%',height:'100%'},homeLocationShade:{position:'absolute',left:0,right:0,bottom:0,padding:12,backgroundColor:'rgba(0,20,70,.56)'},homeLocationName:{fontSize:16,fontWeight:'800',color:'#fff'},homeLocationCount:{fontSize:10,color:'#F2F6FD',marginTop:3},
  homeAgentCard:{width:255,borderRadius:18,backgroundColor:'#fff',padding:13,shadowColor:C.navy,shadowOpacity:.05,shadowRadius:8,elevation:2},homeAgentPhoto:{width:64,height:64,borderRadius:32,marginBottom:9},homeAgentVerified:{position:'absolute',right:12,top:15,flexDirection:'row',alignItems:'center',gap:3},homeAgentVerifiedText:{fontSize:9,fontWeight:'700',color:C.green},homeAgentActions:{flexDirection:'row',alignItems:'center',gap:8,marginTop:10},homeAgentButton:{flex:1,height:40,borderRadius:20,backgroundColor:'#E1EBFF',alignItems:'center',justifyContent:'center'},homeAgentButtonText:{fontSize:11,fontWeight:'800',color:C.primary},
  homeLocalListing:{padding:12,borderRadius:14,backgroundColor:'#fff',flexDirection:'row',alignItems:'center',gap:9},homeDemoNote:{fontSize:10,lineHeight:15,color:'#727786',fontStyle:'italic'},homeQuote:{width:260,minHeight:160,borderRadius:17,padding:16,backgroundColor:'#fff',gap:8},homeQuoteText:{fontSize:13,lineHeight:20,color:C.navy,fontWeight:'600'},
  homeCommunityGrid:{flexDirection:'row',flexWrap:'wrap',gap:9},homeCommunityCard:{width:'48%',minHeight:116,padding:13,borderRadius:16,backgroundColor:'#fff',justifyContent:'space-between'},homeFaq:{paddingVertical:13,paddingHorizontal:13,borderRadius:14,backgroundColor:'#fff'},homeFaqQuestion:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8},homeFinalCta:{borderRadius:21,padding:19,gap:7},homeFinalTitle:{fontSize:22,fontWeight:'800',lineHeight:28,color:'#fff'},
  homeFooter:{padding:17,borderRadius:18,backgroundColor:'#EDF1F8',gap:14},homeFooterColumns:{flexDirection:'row',flexWrap:'wrap',gap:15},homeFooterColumn:{width:'46%',gap:8},homeFooterTitle:{fontSize:12,fontWeight:'800',color:C.navy,marginBottom:2},homeFooterLink:{minHeight:28,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},homeFooterBottom:{flexDirection:'row',flexWrap:'wrap',gap:14,paddingTop:10,borderTopWidth:1,borderTopColor:'#D9E0EC'},homeFooterLegal:{fontSize:10,fontWeight:'700',color:C.primary},homeCopyright:{fontSize:10,color:C.text,textAlign:'center'},
});
