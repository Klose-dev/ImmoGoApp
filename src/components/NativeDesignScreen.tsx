import React from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { DesignNode, DesignScreen } from '../generated/designManifest';

type Navigation = {
  navigate: (route: string, params?: object) => void;
  goBack: () => void;
};

const COLORS = {
  background: '#F7F9FF',
  surface: '#FFFFFF',
  surfaceLow: '#F0F4FB',
  surfaceHigh: '#E4E8EF',
  surfaceHighest: '#DFE3EA',
  text: '#171C21',
  muted: '#424654',
  outline: '#727786',
  outlineVariant: '#C2C6D7',
  primary: '#004CB6',
  primaryContainer: '#0B63E5',
  primaryFixed: '#DAE2FF',
  secondary: '#4959A7',
  secondaryFixed: '#DEE1FF',
  tertiary: '#005977',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
  success: '#22A447',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
};

const TAILWIND_COLORS: Record<string, string> = {
  ...COLORS,
  'on-surface': COLORS.text,
  'on-surface-variant': COLORS.muted,
  'surface-bright': COLORS.background,
  'surface-variant': COLORS.surfaceHighest,
  'surface-container': COLORS.surfaceHigh,
  'surface-container-low': COLORS.surfaceLow,
  'surface-container-lowest': COLORS.white,
  'surface-container-high': COLORS.surfaceHigh,
  'surface-container-highest': COLORS.surfaceHighest,
  'surface-dim': '#D6DAE1',
  'surface-tint': '#0057CE',
  'on-primary': COLORS.white,
  'on-primary-container': '#E8ECFF',
  'on-primary-fixed': '#001946',
  'primary-fixed-dim': '#B1C5FF',
  'inverse-primary': '#B1C5FF',
  'on-secondary': COLORS.white,
  'on-secondary-fixed': '#001258',
  'on-secondary-fixed-variant': '#30408D',
  'secondary-fixed-dim': '#B9C3FF',
  'on-secondary-container': '#2A3B88',
  'on-tertiary': COLORS.white,
  'on-tertiary-fixed': '#001E2B',
  'on-tertiary-fixed-variant': '#004D67',
  'tertiary-fixed': '#75D1FF',
  'tertiary-fixed-dim': '#75D1FF',
  'tertiary-container': '#007399',
  'on-error': COLORS.white,
  'on-error-container': '#93000A',
  'inverse-surface': '#2C3136',
  'inverse-on-surface': '#F0F4FB',
  'on-background': COLORS.text,
  'on-tertiary-container': '#D8F0FF',
  'orange': '#F59E0B',
  'orange-100': '#FFEDD5',
  'orange-700': '#C2410C',
  'yellow-100': '#FEF9C3',
  'yellow-800': '#854D0E',
  'red': '#EF4444',
  'green': '#22C55E',
  'blue': '#3B82F6',
  'white': '#FFFFFF',
  'black': '#000000',
  'transparent': 'transparent',
};

const SPACING: Record<string, number> = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  safe: 0,
};

const TEXT_SIZES: Record<string, number> = {
  xs: 11,
  sm: 12,
  base: 14,
  lg: 16,
  xl: 18,
  '2xl': 20,
  '3xl': 24,
  '4xl': 30,
  '5xl': 36,
  'headline-sm': 16,
  'headline-md': 20,
  'headline-lg': 28,
  'headline-xl': 32,
  'body-sm': 12,
  'body-md': 14,
  'body-lg': 16,
  'label-sm': 11,
  'label-md': 12,
  'label-lg': 14,
  'title-lg': 18,
  'title-md': 16,
};

const ICON_ALIASES: Record<string, string> = {
  arrow_back: 'arrow-back',
  arrow_back_ios_new: 'arrow-back',
  arrow_back_ios: 'arrow-back',
  arrow_forward: 'arrow-forward',
  arrow_forward_ios: 'arrow-forward',
  arrow_upward: 'arrow-up',
  arrow_downward: 'arrow-down',
  chevron_left: 'chevron-back',
  chevron_right: 'chevron-forward',
  keyboard_arrow_down: 'chevron-down',
  keyboard_arrow_up: 'chevron-up',
  expand_more: 'chevron-down',
  expand_less: 'chevron-up',
  close: 'close',
  cancel: 'close',
  check: 'checkmark',
  check_circle: 'checkmark-circle',
  check_circle_outline: 'checkmark-circle-outline',
  radio_button_unchecked: 'radio-button-off',
  radio_button_checked: 'radio-button-on',
  home: 'home',
  home_work: 'home',
  apartment: 'business',
  house: 'home',
  location_on: 'location',
  location_city: 'location',
  pin_drop: 'location',
  my_location: 'navigate',
  near_me: 'navigate',
  search: 'search',
  search_off: 'search-outline',
  manage_search: 'search-outline',
  tune: 'options-outline',
  filter_list: 'filter-outline',
  notifications: 'notifications',
  notifications_active: 'notifications',
  notifications_off: 'notifications-off',
  notifications_none: 'notifications-outline',
  person: 'person',
  person_add: 'person-add',
  person_outline: 'person-outline',
  group: 'people',
  groups: 'people',
  badge: 'card',
  verified: 'shield-checkmark',
  verified_user: 'shield-checkmark',
  shield: 'shield',
  shield_person: 'shield-checkmark',
  shield_with_heart: 'shield-checkmark',
  lock: 'lock-closed',
  lock_open: 'lock-open',
  lock_reset: 'lock-closed',
  visibility: 'eye',
  visibility_off: 'eye-off',
  eye: 'eye',
  eye_off: 'eye-off',
  fingerprint: 'finger-print',
  face: 'happy',
  call: 'call',
  phone: 'call',
  phone_in_talk: 'call',
  phone_android: 'phone-portrait',
  smartphone: 'phone-portrait',
  chat: 'chatbubble',
  chat_bubble: 'chatbubble',
  forum: 'chatbubbles',
  message: 'chatbubble',
  mail: 'mail',
  alternate_email: 'at',
  email: 'mail',
  construction: 'construct',
  handyman: 'construct',
  home_repair_service: 'construct',
  construct: 'construct',
  local_shipping: 'car',
  directions_car: 'car',
  directions: 'navigate',
  map: 'map',
  place: 'location',
  calendar_month: 'calendar',
  calendar_today: 'calendar',
  event: 'calendar',
  event_available: 'calendar',
  schedule: 'time',
  timer: 'time',
  hourglass_top: 'hourglass',
  hourglass_bottom: 'hourglass',
  sync: 'sync',
  refresh: 'refresh',
  replay: 'refresh',
  language: 'language',
  settings: 'settings',
  account_circle: 'person-circle',
  logout: 'log-out',
  login: 'log-in',
  logout_outline: 'log-out-outline',
  add: 'add',
  add_circle: 'add-circle',
  remove: 'remove',
  remove_circle: 'remove-circle',
  edit: 'create',
  edit_square: 'create',
  delete: 'trash',
  delete_outline: 'trash-outline',
  save: 'save',
  download: 'download',
  upload_file: 'cloud-upload',
  attach_file: 'attach',
  add_a_photo: 'camera',
  photo_camera: 'camera',
  image: 'image',
  wallet: 'wallet',
  payments: 'card',
  payment: 'card',
  credit_card: 'card',
  account_balance_wallet: 'wallet',
  account_balance: 'business',
  receipt_long: 'receipt',
  receipt: 'receipt',
  star: 'star',
  star_border: 'star-outline',
  favorite: 'heart',
  favorite_border: 'heart-outline',
  favorite_outline: 'heart-outline',
  bookmark: 'bookmark',
  bookmark_border: 'bookmark-outline',
  bookmark_outline: 'bookmark-outline',
  info: 'information-circle',
  info_outline: 'information-circle-outline',
  help_outline: 'help-circle-outline',
  error: 'alert-circle',
  warning: 'warning',
  priority_high: 'warning',
  cloud_off: 'cloud-offline',
  wifi_off: 'wifi-off',
  wifi: 'wifi',
  history: 'time-outline',
  assignment: 'document-text',
  description: 'document-text',
  article: 'document-text',
  menu: 'menu',
  more_vert: 'ellipsis-vertical',
  more_horiz: 'ellipsis-horizontal',
  share: 'share-social',
  content_copy: 'copy',
  print: 'print',
  analytics: 'analytics',
  insights: 'analytics',
  query_stats: 'analytics',
  trending_up: 'trending-up',
  auto_graph: 'trending-up',
  key: 'key',
  vpn_key: 'key',
  key_off: 'key',
  real_estate_agent: 'briefcase',
  workspace_premium: 'diamond',
  work: 'briefcase',
  support_agent: 'headset',
  headset_mic: 'headset',
  bolt: 'flash',
  bolt_outlined: 'flash-outline',
  auto_awesome: 'sparkles',
  sparkles: 'sparkles',
  radar: 'radio',
  sensors: 'radio',
  broadcast: 'radio',
  smart_toy: 'hardware-chip',
  navigation: 'navigate',
  route: 'git-branch',
  house_siding: 'home',
  storefront: 'storefront',
  local_mall: 'storefront',
  shopping_cart: 'cart',
  shopping_bag: 'bag-handle',
  construction_outlined: 'construct-outline',
  plumbing: 'water',
  water_drop: 'water',
  water_damage: 'water',
  electric_bolt: 'flash',
  format_paint: 'color-palette',
  cleaning_services: 'sparkles',
  local_shipping_outlined: 'car-outline',
  chair: 'home',
  bed: 'bed',
  king_bed: 'bed',
  bedroom_parent: 'bed',
  bathtub: 'water',
  shower: 'water',
  square_foot: 'resize',
  aspect_ratio: 'resize',
  fullscreen: 'expand',
  fullscreen_exit: 'contract',
  zoom_in: 'add-circle-outline',
  zoom_out: 'remove-circle-outline',
  layers: 'layers',
  list: 'list',
  format_list_bulleted: 'list',
  dashboard: 'grid',
  apps: 'grid',
  grid_view: 'grid',
  schedule_outlined: 'time-outline',
  pending: 'time-outline',
  done_all: 'checkmark-done',
  task_alt: 'checkmark-circle',
  fact_check: 'checkmark-done',
  rule: 'checkmark-done',
  new_releases: 'sparkles',
  lightbulb: 'bulb',
  tips_and_updates: 'bulb-outline',
  wb_sunny: 'sunny',
  wb_twilight: 'partly-sunny',
  bedtime: 'moon',
  dark_mode: 'moon',
  light_mode: 'sunny',
  gavel: 'hammer',
  policy: 'document-text',
  privacy_tip: 'document-text',
  school: 'school',
  menu_book: 'book',
  book: 'book',
  newspaper: 'newspaper',
  campaign: 'megaphone',
  send: 'send',
  send_outlined: 'send-outline',
  attach_money: 'cash',
  paid: 'cash',
  currency_exchange: 'swap-horizontal',
  swap_horiz: 'swap-horizontal',
  swap_vert: 'swap-vertical',
  autorenew: 'refresh',
  cached: 'refresh',
  hourglass_empty: 'hourglass-outline',
  schedule_send: 'time-outline',
  alarm: 'alarm',
  volume_up: 'volume-high',
  repeat: 'repeat',
  skip_next: 'play-skip-forward',
  play_arrow: 'play',
  pause: 'pause',
  pause_circle: 'pause-circle',
  mic: 'mic',
  keyboard: 'keypad',
  keyboard_backspace: 'backspace',
  backspace: 'backspace',
  dialpad: 'keypad',
  tag: 'pricetag',
  sell: 'pricetag',
  local_offer: 'pricetag',
  rocket_launch: 'rocket',
  speed: 'speedometer',
  shield_check: 'shield-checkmark',
  gpp_good: 'shield-checkmark',
  verified_outlined: 'shield-checkmark-outline',
  open_in_new: 'open-outline',
  launch: 'open-outline',
  link: 'link',
  qr_code: 'qr-code',
  barcode_reader: 'barcode',
  contact_support: 'help-buddy',
  chat_info: 'information-circle',
  error_outline: 'alert-circle-outline',
  block: 'ban',
  report: 'flag',
  flag: 'flag',
  dangerous: 'warning',
  no_photography: 'image-outline',
  money_off: 'cash-outline',
  receipt_long_outlined: 'receipt-outline',
  event_busy: 'calendar-clear',
  event_note: 'calendar-outline',
  calendar_add_on: 'calendar-number',
  today: 'today',
  view_in_ar: 'cube',
  view_in_ar_new: 'cube',
  explore: 'compass',
  travel_explore: 'compass',
  cottage: 'home',
  chalet: 'home',
  king_bed_outlined: 'bed-outline',
  kitchen: 'restaurant',
  restaurant: 'restaurant',
  weekend: 'business-outline',
  door_front: 'door-open',
  sensor_door: 'door-open',
  elevator: 'arrow-up',
  stairs: 'trending-up',
  local_parking: 'car-outline',
  parking: 'car-outline',
  ac_unit: 'snow',
  wifi_tethering: 'wifi',
  bolt_sharp: 'flash',
  workspaces: 'grid',
  domain: 'business',
  terminal: 'terminal',
  code: 'code-slash',
  numbers: 'numerical',
  calculate: 'calculator',
  percent: 'percent',
  attach_file_outlined: 'attach-outline',
  camera_alt: 'camera',
  videocam: 'videocam',
  image_outlined: 'image-outline',
  image_not_supported: 'image-outline',
  brush: 'brush',
  draw: 'brush',
  text_fields: 'text',
  title: 'text',
  format_quote: 'chatbox-ellipses',
  format_list_numbered: 'list',
  pin: 'pin',
  push_pin: 'pin',
  map_search: 'map',
  zoom_out_map: 'expand',
  streetview: 'walk',
  emoji_events: 'trophy',
  military_tech: 'medal',
  handshake: 'people',
  volunteer_activism: 'heart',
  family_restroom: 'people',
  elderly: 'person',
  child_care: 'people',
  accessible: 'accessibility',
  health_and_safety: 'medkit',
  medical_services: 'medkit',
  local_hospital: 'medkit',
  vaccines: 'medkit',
  biotech: 'flask',
  science: 'flask',
  psychology: 'bulb',
  neurology: 'bulb',
  medication: 'medkit',
  pharmacy: 'medkit',
  local_pharmacy: 'medkit',
  health_and_safety_outlined: 'medkit-outline',
  verified_user_outlined: 'shield-outline',
  gavel_outlined: 'hammer-outline',
  balance: 'scale',
  scale: 'scale',
  account_balance_wallet_outlined: 'wallet-outline',
  currency_ruble: 'cash',
  currency_bitcoin: 'cash',
  currency_franc: 'cash',
  currency_pound: 'cash',
  currency_yen: 'cash',
  euro_symbol: 'cash',
  money: 'cash',
  request_quote: 'document-text',
  price_check: 'pricetag',
  sell_outline: 'pricetag-outline',
  storefront_outlined: 'storefront-outline',
  shopping_cart_checkout: 'cart',
  shopping_bag_outlined: 'bag-outline',
  inventory: 'cube',
  inventory_2: 'cube',
  package: 'cube',
  package_2: 'cube',
  box: 'cube',
  local_activity: 'ticket',
  confirmation_number: 'ticket',
  redeem: 'gift',
  card_giftcard: 'gift',
  featured_seasonal_and_gifts: 'gift',
  workspace_premium_outlined: 'diamond-outline',
  diamond: 'diamond',
  stars: 'star',
  military_tech_outlined: 'medal-outline',
  shield_moon: 'shield',
  privacy: 'lock-closed',
  admin_panel_settings: 'settings',
  manage_accounts: 'people',
  no_accounts: 'person-remove',
  no_encryption: 'lock-open',
  enhanced_encryption: 'lock-closed',
  security: 'shield-checkmark',
  shield_lock: 'lock-closed',
  key_outline: 'key-outline',
  key_off_outlined: 'key-outline',
  password: 'key',
  pin_drop_outlined: 'location-outline',
  my_location_outlined: 'locate-outline',
  location_on_outlined: 'location-outline',
  location_off: 'location-outline',
  wrong_location: 'location-outline',
  add_location: 'location',
  add_location_alt: 'location',
  edit_location: 'location',
  map_pin: 'location',
  compass_calibration: 'compass',
  public: 'globe',
  language_outlined: 'language-outline',
  translate: 'language',
  flag_outlined: 'flag-outline',
  outlined_flag: 'flag-outline',
  emoji_flags: 'flag',
  coronavirus: 'medkit',
  temperature: 'thermometer',
  thermostat: 'thermometer',
  device_thermostat: 'thermometer',
  sunny: 'sunny',
  cloud: 'cloud',
  cloud_download: 'cloud-download',
  cloud_upload: 'cloud-upload',
  wifi_off_outlined: 'wifi-off',
  signal_cellular_off: 'cellular-outline',
  signal_cellular_alt: 'cellular',
  signal_cellular_4_bar: 'cellular',
  battery_full: 'battery-full',
  battery_charging_full: 'battery-charging',
  do_not_disturb_on: 'notifications-off',
  notifications_paused: 'notifications-off',
  notifications_off_outlined: 'notifications-off-outline',
  mark_email_read: 'mail-open',
  markunread_mailbox: 'mail-unread',
  drafts: 'mail-open',
  outbox: 'mail-outline',
  inbox: 'mail',
  rate_review: 'star',
  reviews: 'star',
  thumbs_up_down: 'thumbs-up',
  thumb_up: 'thumbs-up',
  thumb_down: 'thumbs-down',
  mood: 'happy',
  sentiment_satisfied: 'happy',
  sentiment_dissatisfied: 'sad',
  sentiment_neutral: 'remove',
  add_reaction: 'happy',
  chat_bubble_outline: 'chatbubble-outline',
  comment: 'chatbubble',
  comments: 'chatbubbles',
  forum_outlined: 'chatbubbles-outline',
  add_comment: 'chatbubble',
  quickreply: 'chatbubble-ellipses',
  reply: 'return-up-back',
  forward_to_inbox: 'mail-open',
  contact_phone: 'call',
  contact_mail: 'mail',
  dialer_sip: 'call',
  perm_phone_msg: 'chatbubble',
  sms: 'chatbubble',
  rss_feed: 'radio',
  sensors_krx: 'radio',
  radar_outlined: 'radio-outline',
  bolt_outlined_sharp: 'flash-outline',
  magic_button: 'sparkles',
  stars_outlined: 'star-outline',
  auto_fix_high: 'sparkles',
  auto_fix_normal: 'sparkles',
  auto_fix_off: 'sparkles',
  filter_vintage: 'flower',
  local_florist: 'flower',
  park: 'leaf',
  grass: 'leaf',
  eco: 'leaf',
  nature: 'leaf',
  nature_people: 'leaf',
  forest: 'leaf',
  landscape: 'landscape',
  terrain: 'landscape',
  image_outlined_sharp: 'image-outline',
  raw_on: 'image',
  hdr_on: 'image',
  hdr_off: 'image',
  hdr_strong: 'image',
  hdr_weak: 'image',
  photo_library: 'images',
  collections: 'images',
  filter_none: 'duplicate',
  filter_alt: 'filter',
  filter_alt_off: 'filter-outline',
  filter_list_off: 'filter-outline',
  filter_list_outlined: 'filter-outline',
  sort: 'filter',
  sort_by_alpha: 'text',
  swap_horiz_outlined: 'swap-horizontal-outline',
  compare_arrows: 'swap-horizontal',
  sync_alt: 'swap-horizontal',
  publish: 'cloud-upload',
  file_upload: 'cloud-upload',
  file_download: 'cloud-download',
  file_copy: 'copy',
  file_present: 'document-attach',
  attachment: 'attach',
  link_off: 'unlink',
  open_with: 'move',
  drag_handle: 'reorder-three',
  drag_indicator: 'reorder-three',
  reorder: 'reorder-three',
  reorder_outlined: 'reorder-three-outline',
  more_time: 'time-outline',
  history_toggle_off: 'time-outline',
  update: 'refresh',
  restart_alt: 'refresh',
  restore: 'refresh',
  undo: 'arrow-undo',
  redo: 'arrow-redo',
  backup: 'cloud-upload',
  cloud_sync: 'sync',
  cloud_circle: 'cloud',
  cloud_done: 'cloud-done',
  cloud_queue: 'cloud',
  cloud_off_outlined: 'cloud-offline-outline',
  cloud_off_sharp: 'cloud-offline-sharp',
  wifi_find: 'wifi',
  wifi_lock: 'wifi',
  wifi_protected_setup: 'wifi',
  network_check: 'wifi',
  signal_wifi_off: 'wifi-off',
  network_wifi: 'wifi',
  network_wifi_1_bar: 'wifi',
  network_wifi_2_bar: 'wifi',
  network_wifi_3_bar: 'wifi',
  network_wifi_4_bar: 'wifi',
  router: 'radio',
  dns: 'server',
  storage: 'server',
  memory: 'hardware-chip',
  devices: 'phone-portrait',
  phonelink: 'phone-portrait',
  phonelink_off: 'phone-portrait',
  smartphone_outlined: 'phone-portrait-outline',
  tablet: 'tablet-portrait',
  tablet_android: 'tablet-portrait',
  tablet_mac: 'tablet-landscape',
  laptop: 'laptop',
  laptop_chromebook: 'laptop',
  laptop_mac: 'laptop',
  laptop_windows: 'laptop',
  computer: 'desktop',
  desktop_windows: 'desktop',
  monitor: 'desktop',
  tv: 'tv',
  smart_display: 'tv',
  keyboard_alt: 'keypad-outline',
  keyboard_outlined: 'keypad-outline',
  keyboard_arrow_left: 'chevron-back',
  keyboard_arrow_right: 'chevron-forward',
  keyboard_double_arrow_left: 'play-skip-back',
  keyboard_double_arrow_right: 'play-skip-forward',
  keyboard_backspace_outlined: 'backspace-outline',
  backspace_outlined: 'backspace-outline',
  space_bar: 'remove',
  keyboard_tab: 'arrow-forward',
  keyboard_return: 'return-down-back',
  keyboard_hide: 'keypad',
  keyboard_command_key: 'terminal',
  keyboard_control_key: 'terminal',
  keyboard_option_key: 'terminal',
  keyboard_capslock: 'arrow-up',
  keyboard_arrow_up_sharp: 'chevron-up-sharp',
  keyboard_arrow_down_sharp: 'chevron-down-sharp',
  keyboard_arrow_left_sharp: 'chevron-back-sharp',
  keyboard_arrow_right_sharp: 'chevron-forward-sharp',
  chevron_left_sharp: 'chevron-back-sharp',
  chevron_right_sharp: 'chevron-forward-sharp',
  expand_more_sharp: 'chevron-down-sharp',
  expand_less_sharp: 'chevron-up-sharp',
  first_page: 'play-skip-back',
  last_page: 'play-skip-forward',
  navigate_before: 'chevron-back',
  navigate_next: 'chevron-forward',
  arrow_drop_down: 'chevron-down',
  arrow_drop_up: 'chevron-up',
  arrow_left: 'arrow-back',
  arrow_right: 'arrow-forward',
  arrow_upward_sharp: 'arrow-up-sharp',
  arrow_downward_sharp: 'arrow-down-sharp',
  arrow_back_sharp: 'arrow-back-sharp',
  arrow_forward_sharp: 'arrow-forward-sharp',
  arrow_circle_left: 'arrow-back-circle',
  arrow_circle_right: 'arrow-forward-circle',
  arrow_circle_up: 'arrow-up-circle',
  arrow_circle_down: 'arrow-down-circle',
  arrow_circle_left_outline: 'arrow-back-circle-outline',
  arrow_circle_right_outline: 'arrow-forward-circle-outline',
  arrow_circle_up_outline: 'arrow-up-circle-outline',
  arrow_circle_down_outline: 'arrow-down-circle-outline',
  arrow_back_outlined: 'arrow-back-outline',
  arrow_forward_outlined: 'arrow-forward-outline',
  arrow_upward_outlined: 'arrow-up-outline',
  arrow_downward_outlined: 'arrow-down-outline',
  arrow_upward_alt: 'arrow-up',
  arrow_downward_alt: 'arrow-down',
  arrow_left_alt: 'arrow-back',
  arrow_right_alt: 'arrow-forward',
  arrow_upward_alt1: 'arrow-up',
  arrow_downward_alt1: 'arrow-down',
  arrow_left_alt1: 'arrow-back',
  arrow_right_alt1: 'arrow-forward',
};

function lengthValue(value: string | undefined, fallback?: number): number | string | undefined {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (trimmed.endsWith('%')) return trimmed;
  if (trimmed.endsWith('px')) return Number.parseFloat(trimmed);
  if (trimmed.endsWith('rem') || trimmed.endsWith('em')) return Number.parseFloat(trimmed) * 16;
  if (trimmed.endsWith('vw')) return `${Number.parseFloat(trimmed)}%`;
  if (trimmed.endsWith('vh')) return `${Number.parseFloat(trimmed)}%`;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return fallback;
}

function spacingValue(value: string | undefined): number | string | undefined {
  if (!value) return undefined;
  if (value === 'full' || value === 'screen') return '100%';
  if (value === 'auto') return undefined;
  if (value === 'px') return 1;
  if (value === 'safe') return 0;
  if (value in SPACING) return SPACING[value];
  if (value.endsWith('%')) return value;
  if (/^\d+(\.\d+)?$/.test(value)) return Number(value) * 4;
  const bracket = value.match(/^\[(.+)\]$/);
  if (bracket) return lengthValue(bracket[1]);
  return undefined;
}

function colorValue(value: string | undefined): string | undefined {
  if (!value) return undefined;
  let color = value;
  if (color.startsWith('[') && color.endsWith(']')) color = color.slice(1, -1);
  if (color.startsWith('#') || color.startsWith('rgb') || color.startsWith('hsl') || color === 'transparent') return color;
  if (color.includes('/')) {
    const [name, opacity] = color.split('/');
    const base = TAILWIND_COLORS[name];
    if (base && base.startsWith('#') && /^\d+$/.test(opacity)) {
      const alpha = Math.max(0, Math.min(100, Number(opacity))) / 100;
      const hex = base.slice(1);
      const expanded = hex.length === 3 ? hex.split('').map(character => character + character).join('') : hex;
      if (expanded.length === 6) {
        const red = Number.parseInt(expanded.slice(0, 2), 16);
        const green = Number.parseInt(expanded.slice(2, 4), 16);
        const blue = Number.parseInt(expanded.slice(4, 6), 16);
        return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
      }
    }
    return base;
  }
  return TAILWIND_COLORS[color];
}

function inlineStyle(style: string | undefined): Record<string, unknown> {
  if (!style) return {};
  const output: Record<string, unknown> = {};
  for (const declaration of style.split(';')) {
    const colon = declaration.indexOf(':');
    if (colon < 0) continue;
    const property = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (!property || !value) continue;
    switch (property) {
      case 'background-color': output.backgroundColor = value; break;
      case 'background': output.backgroundColor = value; break;
      case 'background-image': break;
      case 'color': output.color = value; break;
      case 'border-color': output.borderColor = value; break;
      case 'border-radius': output.borderRadius = lengthValue(value); break;
      case 'border-width': output.borderWidth = lengthValue(value); break;
      case 'border-top-width': output.borderTopWidth = lengthValue(value); break;
      case 'border-right-width': output.borderRightWidth = lengthValue(value); break;
      case 'border-bottom-width': output.borderBottomWidth = lengthValue(value); break;
      case 'border-left-width': output.borderLeftWidth = lengthValue(value); break;
      case 'width': output.width = lengthValue(value); break;
      case 'height': output.height = lengthValue(value); break;
      case 'min-width': output.minWidth = lengthValue(value); break;
      case 'min-height': output.minHeight = lengthValue(value); break;
      case 'max-width': output.maxWidth = lengthValue(value); break;
      case 'max-height': output.maxHeight = lengthValue(value); break;
      case 'margin': output.margin = lengthValue(value); break;
      case 'margin-top': output.marginTop = lengthValue(value); break;
      case 'margin-right': output.marginRight = lengthValue(value); break;
      case 'margin-bottom': output.marginBottom = lengthValue(value); break;
      case 'margin-left': output.marginLeft = lengthValue(value); break;
      case 'padding': output.padding = lengthValue(value); break;
      case 'padding-top': output.paddingTop = lengthValue(value); break;
      case 'padding-right': output.paddingRight = lengthValue(value); break;
      case 'padding-bottom': output.paddingBottom = lengthValue(value); break;
      case 'padding-left': output.paddingLeft = lengthValue(value); break;
      case 'opacity': output.opacity = Number.parseFloat(value); break;
      case 'z-index': output.zIndex = Number.parseInt(value, 10); break;
      case 'top': output.top = lengthValue(value); break;
      case 'right': output.right = lengthValue(value); break;
      case 'bottom': output.bottom = lengthValue(value); break;
      case 'left': output.left = lengthValue(value); break;
      case 'gap': output.gap = lengthValue(value); break;
      case 'flex': output.flex = Number.parseFloat(value); break;
      case 'flex-direction': output.flexDirection = value; break;
      case 'flex-wrap': output.flexWrap = value; break;
      case 'align-items': output.alignItems = value === 'flex-start' ? 'flex-start' : value; break;
      case 'justify-content': output.justifyContent = value; break;
      case 'position': output.position = value === 'fixed' ? 'absolute' : value; break;
      case 'overflow': output.overflow = value; break;
      case 'aspect-ratio': output.aspectRatio = value; break;
      case 'font-size': output.fontSize = lengthValue(value); break;
      case 'font-weight': output.fontWeight = value; break;
      case 'line-height': output.lineHeight = lengthValue(value); break;
      case 'text-align': output.textAlign = value; break;
      case 'letter-spacing': output.letterSpacing = lengthValue(value); break;
      default: break;
    }
  }
  return output;
}

function tailwindStyle(className: string | undefined): Record<string, unknown> {
  if (!className) return {};
  const style: Record<string, unknown> = {};
  const classes = className.split(/\s+/).filter(Boolean);
  let gridColumns = 1;
  let hasGrid = false;

  for (const token of classes) {
    if (token === 'flex' || token === 'inline-flex') { style.display = 'flex'; style.flexDirection = token === 'inline-flex' ? 'row' : style.flexDirection; }
    if (token === 'grid' || token === 'inline-grid') { hasGrid = true; style.flexDirection = 'row'; style.flexWrap = 'wrap'; }
    const gridMatch = token.match(/^grid-cols-(\d+)$/);
    if (gridMatch) { hasGrid = true; gridColumns = Number(gridMatch[1]); style.flexDirection = 'row'; style.flexWrap = 'wrap'; }
    if (token === 'flex-row') style.flexDirection = 'row';
    if (token === 'flex-row-reverse') style.flexDirection = 'row-reverse';
    if (token === 'flex-col') style.flexDirection = 'column';
    if (token === 'flex-col-reverse') style.flexDirection = 'column-reverse';
    if (token === 'flex-wrap') style.flexWrap = 'wrap';
    if (token === 'flex-nowrap') style.flexWrap = 'nowrap';
    if (token === 'flex-wrap-reverse') style.flexWrap = 'wrap-reverse';
    if (token === 'items-center') style.alignItems = 'center';
    if (token === 'items-start') style.alignItems = 'flex-start';
    if (token === 'items-end') style.alignItems = 'flex-end';
    if (token === 'items-stretch') style.alignItems = 'stretch';
    if (token === 'items-baseline') style.alignItems = 'baseline';
    if (token === 'justify-center') style.justifyContent = 'center';
    if (token === 'justify-between') style.justifyContent = 'space-between';
    if (token === 'justify-around') style.justifyContent = 'space-around';
    if (token === 'justify-evenly') style.justifyContent = 'space-evenly';
    if (token === 'justify-end') style.justifyContent = 'flex-end';
    if (token === 'justify-start') style.justifyContent = 'flex-start';
    if (token === 'content-center') style.alignContent = 'center';
    if (token === 'content-between') style.alignContent = 'space-between';
    if (token === 'flex-1') style.flex = 1;
    if (token === 'flex-auto') style.flex = 1;
    if (token === 'flex-initial') style.flex = 0;
    if (token === 'flex-none') style.flex = 0;
    if (token === 'flex-grow') style.flexGrow = 1;
    if (token === 'flex-grow-0') style.flexGrow = 0;
    if (token === 'flex-shrink') style.flexShrink = 1;
    if (token === 'flex-shrink-0') style.flexShrink = 0;
    if (token === 'shrink') style.flexShrink = 1;
    if (token === 'shrink-0') style.flexShrink = 0;
    if (token === 'grow') style.flexGrow = 1;
    if (token === 'grow-0') style.flexGrow = 0;
    if (token === 'self-start') style.alignSelf = 'flex-start';
    if (token === 'self-end') style.alignSelf = 'flex-end';
    if (token === 'self-center') style.alignSelf = 'center';
    if (token === 'self-stretch') style.alignSelf = 'stretch';
    if (token === 'relative') style.position = 'relative';
    if (token === 'absolute' || token === 'fixed' || token === 'sticky') style.position = 'absolute';
    if (token === 'inset-0') { style.top = 0; style.right = 0; style.bottom = 0; style.left = 0; }
    if (token === 'inset-x-0') { style.left = 0; style.right = 0; }
    if (token === 'inset-y-0') { style.top = 0; style.bottom = 0; }
    if (token === 'top-0') style.top = 0;
    if (token === 'right-0') style.right = 0;
    if (token === 'bottom-0') style.bottom = 0;
    if (token === 'left-0') style.left = 0;
    if (token === 'hidden') style.display = 'none';
    if (token === 'block' || token === 'inline-block') style.display = 'flex';
    if (token === 'overflow-hidden') style.overflow = 'hidden';
    if (token === 'overflow-visible') style.overflow = 'visible';
    if (token === 'overflow-scroll' || token === 'overflow-auto') style.overflow = 'scroll';
    if (token === 'w-full') style.width = '100%';
    if (token === 'h-full') style.height = '100%';
    if (token === 'w-screen') style.width = '100%';
    if (token === 'h-screen') style.height = '100%';
    if (token === 'min-h-screen') style.minHeight = '100%';
    if (token === 'min-w-full') style.minWidth = '100%';
    if (token === 'w-auto' || token === 'h-auto') { /* RN calculates automatically. */ }
    if (token === 'object-cover') style.resizeMode = 'cover';
    if (token === 'object-contain') style.resizeMode = 'contain';
    if (token === 'object-fill') style.resizeMode = 'stretch';
    if (token === 'rounded') style.borderRadius = 4;
    if (token === 'rounded-none') style.borderRadius = 0;
    if (token === 'rounded-sm') style.borderRadius = 2;
    if (token === 'rounded-md') style.borderRadius = 6;
    if (token === 'rounded-lg') style.borderRadius = 8;
    if (token === 'rounded-xl') style.borderRadius = 12;
    if (token === 'rounded-2xl') style.borderRadius = 16;
    if (token === 'rounded-3xl') style.borderRadius = 24;
    if (token === 'rounded-full') style.borderRadius = 9999;
    if (token === 'border') style.borderWidth = 1;
    if (token === 'border-0') style.borderWidth = 0;
    if (token === 'border-2') style.borderWidth = 2;
    if (token === 'border-4') style.borderWidth = 4;
    if (token === 'border-t') style.borderTopWidth = 1;
    if (token === 'border-b') style.borderBottomWidth = 1;
    if (token === 'border-l') style.borderLeftWidth = 1;
    if (token === 'border-r') style.borderRightWidth = 1;
    if (token === 'border-t-0') style.borderTopWidth = 0;
    if (token === 'border-b-0') style.borderBottomWidth = 0;
    if (token === 'border-l-0') style.borderLeftWidth = 0;
    if (token === 'border-r-0') style.borderRightWidth = 0;
    if (token === 'border-dashed' || token === 'border-dotted' || token === 'border-solid') { /* RN borderStyle is set separately below. */ }
    if (token === 'border-dashed') style.borderStyle = 'dashed';
    if (token === 'border-dotted') style.borderStyle = 'dotted';
    if (token === 'shadow-sm' || token === 'shadow' || token === 'shadow-md' || token === 'shadow-lg' || token === 'shadow-xl') {
      style.shadowColor = '#000000';
      style.shadowOpacity = token === 'shadow-sm' ? 0.04 : 0.08;
      style.shadowRadius = token === 'shadow-lg' || token === 'shadow-xl' ? 12 : 6;
      style.shadowOffset = { width: 0, height: token === 'shadow-lg' || token === 'shadow-xl' ? 4 : 1 };
      style.elevation = token === 'shadow-lg' || token === 'shadow-xl' ? 4 : 2;
    }
    if (token === 'shadow-none') { style.shadowOpacity = 0; style.elevation = 0; }
    if (token === 'opacity-0') style.opacity = 0;
    if (token === 'opacity-50') style.opacity = 0.5;
    if (token === 'opacity-100') style.opacity = 1;
    if (token === 'uppercase') style.textTransform = 'uppercase';
    if (token === 'lowercase') style.textTransform = 'lowercase';
    if (token === 'capitalize') style.textTransform = 'capitalize';
    if (token === 'normal-case') style.textTransform = 'none';
    if (token === 'italic') style.fontStyle = 'italic';
    if (token === 'not-italic') style.fontStyle = 'normal';
    if (token === 'underline') style.textDecorationLine = 'underline';
    if (token === 'line-through') style.textDecorationLine = 'line-through';
    if (token === 'no-underline') style.textDecorationLine = 'none';
    if (token === 'text-left') style.textAlign = 'left';
    if (token === 'text-center') style.textAlign = 'center';
    if (token === 'text-right') style.textAlign = 'right';
    if (token === 'text-justify') style.textAlign = 'justify';
    if (token === 'truncate' || token === 'text-ellipsis') style.overflow = 'hidden';
    if (token === 'font-thin') style.fontWeight = '100';
    if (token === 'font-extralight') style.fontWeight = '200';
    if (token === 'font-light') style.fontWeight = '300';
    if (token === 'font-normal') style.fontWeight = '400';
    if (token === 'font-medium') style.fontWeight = '500';
    if (token === 'font-semibold') style.fontWeight = '600';
    if (token === 'font-bold') style.fontWeight = '700';
    if (token === 'font-extrabold') style.fontWeight = '800';
    if (token === 'font-black') style.fontWeight = '900';
    if (token === 'leading-none') style.lineHeight = 1;
    if (token === 'leading-tight') style.lineHeight = 1.15;
    if (token === 'leading-snug') style.lineHeight = 1.3;
    if (token === 'leading-normal') style.lineHeight = 1.5;
    if (token === 'leading-relaxed') style.lineHeight = 1.65;
    if (token === 'leading-loose') style.lineHeight = 2;
    if (token === 'tracking-tight') style.letterSpacing = -0.4;
    if (token === 'tracking-normal') style.letterSpacing = 0;
    if (token === 'tracking-wide') style.letterSpacing = 0.8;
    if (token === 'tracking-wider') style.letterSpacing = 1.2;
    if (token === 'tracking-widest') style.letterSpacing = 2;
    if (token === 'pointer-events-none') style.pointerEvents = 'none';
    if (token === 'aspect-square') style.aspectRatio = 1;
    if (token === 'aspect-video') style.aspectRatio = 16 / 9;
    if (token === 'gap-0') style.gap = 0;

    const simplePatterns: [RegExp, (match: RegExpMatchArray) => void][] = [
      [/^p-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.padding = value; }],
      [/^px-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) { style.paddingLeft = value; style.paddingRight = value; } }],
      [/^py-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) { style.paddingTop = value; style.paddingBottom = value; } }],
      [/^pt-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.paddingTop = value; }],
      [/^pb-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.paddingBottom = value; }],
      [/^pl-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.paddingLeft = value; }],
      [/^pr-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.paddingRight = value; }],
      [/^m-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.margin = value; }],
      [/^mx-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) { style.marginLeft = value; style.marginRight = value; } }],
      [/^my-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) { style.marginTop = value; style.marginBottom = value; } }],
      [/^mt-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.marginTop = value; }],
      [/^mb-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.marginBottom = value; }],
      [/^ml-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.marginLeft = value; }],
      [/^mr-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.marginRight = value; }],
      [/^w-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.width = value; }],
      [/^h-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.height = value; }],
      [/^size-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) { style.width = value; style.height = value; } }],
      [/^min-w-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.minWidth = value; }],
      [/^min-h-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.minHeight = value; }],
      [/^max-w-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.maxWidth = value; }],
      [/^max-h-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.maxHeight = value; }],
      [/^gap-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.gap = value; }],
      [/^gap-x-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.columnGap = value; }],
      [/^gap-y-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.rowGap = value; }],
      [/^space-x-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.columnGap = value; }],
      [/^space-y-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.rowGap = value; }],
      [/^top-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.top = value; }],
      [/^right-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.right = value; }],
      [/^bottom-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.bottom = value; }],
      [/^left-(.+)$/, match => { const value = spacingValue(match[1]); if (value !== undefined) style.left = value; }],
      [/^rounded-(.+)$/, match => { const value = match[1]; if (value in SPACING) style.borderRadius = SPACING[value]; else { const parsed = spacingValue(value); if (typeof parsed === 'number') style.borderRadius = parsed; } }],
      [/^border-(\d+)$/, match => { style.borderWidth = Number(match[1]); }],
      [/^opacity-(\d+)$/, match => { style.opacity = Number(match[1]) / 100; }],
      [/^text-(\d+(?:\.\d+)?)(px|rem|em)?$/, match => { style.fontSize = match[1].endsWith('rem') || match[1].endsWith('em') ? Number.parseFloat(match[1]) * 16 : Number.parseFloat(match[1]); }],
      [/^text-\[(.+)\]$/, match => { const color = colorValue(match[1]); if (color) style.color = color; else { const size = lengthValue(match[1]); if (typeof size === 'number') style.fontSize = size; } }],
      [/^bg-\[(.+)\]$/, match => { const color = colorValue(match[1]); if (color) style.backgroundColor = color; }],
      [/^border-\[(.+)\]$/, match => { const color = colorValue(match[1]); if (color) style.borderColor = color; }],
      [/^leading-(\d+(?:\.\d+)?)$/, match => { style.lineHeight = Number(match[1]) * 4; }],
      [/^tracking-\[(.+)\]$/, match => { const value = lengthValue(match[1]); if (typeof value === 'number') style.letterSpacing = value; }],
    ];

    for (const [pattern, apply] of simplePatterns) {
      const match = token.match(pattern);
      if (match) apply(match);
    }

    if (token in TEXT_SIZES) style.fontSize = TEXT_SIZES[token];
    const textSizeMatch = token.match(/^text-(.+)$/);
    if (textSizeMatch && textSizeMatch[1] in TEXT_SIZES) style.fontSize = TEXT_SIZES[textSizeMatch[1]];
    if (token.startsWith('text-') && !token.includes('[')) {
      const color = colorValue(token.slice(5));
      if (color && !['left', 'center', 'right', 'justify', 'ellipsis', 'clip'].includes(token.slice(5))) style.color = color;
    }
    if (token.startsWith('bg-') && !token.includes('[') && !token.startsWith('bg-gradient')) {
      const color = colorValue(token.slice(3));
      if (color) style.backgroundColor = color;
    }
    if (token.startsWith('border-') && !token.includes('[') && !['dashed', 'dotted', 'solid', '0', '2', '4', 't', 'b', 'l', 'r'].includes(token.slice(7))) {
      const color = colorValue(token.slice(7));
      if (color) style.borderColor = color;
    }
  }

  if (hasGrid && gridColumns > 1) {
    // The child renderer applies the matching width; keep wrapping enabled here.
    (style as Record<string, unknown> & { __gridColumns?: number }).__gridColumns = gridColumns;
  }
  return style;
}

function gradientFor(className: string | undefined): readonly [string, string, ...string[]] | null {
  if (!className || !/(?:^|\s)bg-gradient-to-/.test(className)) return null;
  const classes = className.split(/\s+/);
  const from = classes.find(token => token.startsWith('from-'));
  const via = classes.find(token => token.startsWith('via-'));
  const to = classes.find(token => token.startsWith('to-'));
  const start = from ? colorValue(from.slice(5)) : undefined;
  const middle = via ? colorValue(via.slice(4)) : undefined;
  const end = to ? colorValue(to.slice(3)) : undefined;
  if (!start && !end) return null;
  const colors = [start ?? end ?? COLORS.primary, ...(middle ? [middle] : []), end ?? start ?? COLORS.primaryContainer];
  return colors as unknown as readonly [string, string, ...string[]];
}

function styleFor(node: DesignNode): Record<string, unknown> {
  if (node.kind !== 'element') return {};
  const className = node.attributes.class;
  const tailwind = tailwindStyle(className);
  delete tailwind.__gridColumns;
  return { ...tailwind, ...inlineStyle(node.attributes.style) };
}

function iconName(icon: string): string {
  const normalized = icon.toLowerCase().replace(/_/g, '-').replace(/-outlined$/, '-outline').replace(/-sharp$/, '');
  const alias = ICON_ALIASES[icon] ?? ICON_ALIASES[normalized] ?? ICON_ALIASES[icon.replace(/-/g, '_')];
  const glyphMap = Ionicons.glyphMap as Record<string, unknown>;
  if (alias && Object.prototype.hasOwnProperty.call(glyphMap, alias)) return alias;
  // Unknown Material Symbols and unsupported aliases must not render a broken glyph.
  return 'ellipse-outline';
}

const NAV_PATHS: Record<string, string> = {
  home: 'immogo_home',
  search: 'immogo_search_results',
  services: '40_services_marketplace',
  messages: '23_chat_list',
  profile: 'immogo_profile',
};

function routeNameFor(value: string): string | null {
  const route = value.trim();
  if (!route || route === '#' || route.startsWith('javascript:') || route.startsWith('mailto:') || route.startsWith('tel:') || route.startsWith('sms:')) return null;
  if (route.startsWith('http://') || route.startsWith('https://')) return null;
  const path = route.replace(/^\/+/, '').split(/[?#]/)[0];
  if (!path) return null;
  return path.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').replace(/_+/g, '_') || null;
}

function showLocalAction(label: string): void {
  Alert.alert('Aperçu local', `${label || 'Cette action'} ne déclenche pas de service externe dans cette version prototype.`);
}

function openPress(node: DesignNode, navigation: Navigation | null): void {
  if (node.kind !== 'element') return;
  const attributes = node.attributes;
  const href = attributes.href;
  if (href?.startsWith('http://') || href?.startsWith('https://')) {
    void Linking.openURL(href).catch(() => Alert.alert('Lien indisponible', 'Impossible d’ouvrir ce lien.'));
    return;
  }
  if (href?.startsWith('tel:') || href?.startsWith('sms:') || href?.startsWith('mailto:')) {
    void Linking.openURL(href).catch(() => Alert.alert('Action indisponible', 'Impossible d’ouvrir cette application.'));
    return;
  }
  const route = routeNameFor(href ?? '') ?? NAV_PATHS[attributes['data-path'] ?? ''] ?? routeNameFor(attributes['data-path'] ?? '');
  if (route && navigation) {
    navigation.navigate(route);
    return;
  }
  const action = attributes.onclick?.match(/triggerAction\(['"]([^'"]+)/)?.[1] ?? '';
  if (action && navigation) {
    const target = NAV_PATHS[action.toLowerCase()] ?? (action.toLowerCase() === 'ask' ? '24_chat_conversation' : action.toLowerCase() === 'book' ? '25_book_a_visit' : action.toLowerCase() === 'done' ? '40_services_marketplace' : action.toLowerCase() === 'find' ? 'immogo_search_results' : null);
    if (target) { navigation.navigate(target); return; }
  }
  const label = cleanTextForLabel(node);
  showLocalAction(label);
}

function cleanTextForLabel(node: DesignNode): string {
  if (node.kind === 'text') return node.text;
  if (node.kind === 'icon') return '';
  return node.children.map(cleanTextForLabel).join(' ').replace(/\s+/g, ' ').trim();
}

function renderChildren(node: DesignNode, navigation: Navigation | null): React.ReactNode[] {
  if (node.kind !== 'element') return [];
  const className = node.attributes.class ?? '';
  const grid = className.split(/\s+/).find(token => token.startsWith('grid-cols-'));
  const columns = grid ? Number(grid.slice('grid-cols-'.length)) : 1;
  return node.children.map(child => {
    if (columns > 1 && child.kind === 'element' && !['absolute', 'fixed'].some(token => (child.attributes.class ?? '').split(/\s+/).includes(token))) {
      return <View key={child.key} style={{ width: `${100 / columns}%`, paddingHorizontal: 4 }}>{renderNode(child, child.key, navigation)}</View>;
    }
    return renderNode(child, child.key, navigation);
  });
}

function renderNode(node: DesignNode, key: string, navigation: Navigation | null): React.ReactNode {
  if (node.kind === 'text') return <Text key={key} style={styles.text}>{node.text}</Text>;
  if (node.kind === 'icon') {
    return <Ionicons key={key} name={iconName(node.icon) as any} size={18} color={COLORS.muted} style={styles.icon} />;
  }

  const tag = node.tag;
  const className = node.attributes.class;
  const style = styleFor(node) as ViewStyle & TextStyle;
  const children = renderChildren(node, navigation);

  if (tag === 'hr') return <View key={key} style={[styles.horizontalRule, style]} />;
  if (tag === 'br') return <View key={key} style={styles.lineBreak} />;
  if (tag === 'img') {
    const source = node.attributes.src;
    if (!source) return null;
    return <Image key={key} source={{ uri: source }} style={[styles.image, style as any]} contentFit={className?.includes('object-contain') ? 'contain' : 'cover'} cachePolicy="memory-disk" accessibilityLabel={node.attributes.alt || node.attributes.title || 'Image'} />;
  }
  if (tag === 'input') {
    const type = (node.attributes.type ?? 'text').toLowerCase();
    if (type === 'hidden') return null;
    if (type === 'checkbox' || type === 'radio') {
      const checked = node.attributes.checked !== undefined;
      return <Pressable key={key} accessibilityRole={type} accessibilityState={{ checked }} style={[type === 'checkbox' ? styles.checkbox : styles.radio, checked && styles.checkedInput, style]} onPress={() => { /* Original visual state is preserved; no external service is called. */ }}><View style={[styles.checkMark, !checked && styles.invisible]} /></Pressable>;
    }
    if (type === 'submit' || type === 'button' || type === 'reset') {
      return <Pressable key={key} style={[styles.button, style]} onPress={() => showLocalAction(node.attributes.value ?? 'Envoyer')}><Text style={styles.buttonText}>{node.attributes.value ?? 'Envoyer'}</Text></Pressable>;
    }
    if (type === 'range') return <View key={key} style={[styles.rangeTrack, style]}><View style={styles.rangeThumb} /></View>;
    if (type === 'file') return <Pressable key={key} style={[styles.fileInput, style]} onPress={() => showLocalAction('Ajouter un fichier')}><Text style={styles.buttonText}>{node.attributes.value || 'Ajouter un fichier'}</Text></Pressable>;
    return <TextInput key={key} style={[styles.input, style, node.attributes['aria-label'] ? undefined : undefined]} placeholder={node.attributes.placeholder} defaultValue={node.attributes.value} editable={node.attributes.disabled === undefined && node.attributes.readonly === undefined} secureTextEntry={type === 'password'} keyboardType={type === 'email' ? 'email-address' : type === 'number' || type === 'tel' ? (type === 'tel' ? 'phone-pad' : 'numeric') : 'default'} maxLength={node.attributes.maxlength ? Number(node.attributes.maxlength) : undefined} accessibilityLabel={node.attributes['aria-label'] ?? node.attributes.placeholder ?? node.attributes.name} />;
  }
  if (tag === 'textarea') {
    return <TextInput key={key} style={[styles.input, styles.textArea, style]} placeholder={node.attributes.placeholder} defaultValue={cleanTextForLabel(node)} editable={node.attributes.disabled === undefined && node.attributes.readonly === undefined} multiline accessibilityLabel={node.attributes['aria-label'] ?? node.attributes.name} />;
  }
  if (tag === 'select') {
    return <Pressable key={key} style={[styles.select, style]} onPress={() => showLocalAction('Choisir une option')}><Text style={styles.selectText}>{cleanTextForLabel(node) || 'Choisir'}</Text><Ionicons name="chevron-down" size={18} color={COLORS.muted} /></Pressable>;
  }

  const isButton = tag === 'button' || node.attributes.role === 'button' || (tag === 'a' && node.attributes.role === 'button');
  if (isButton) {
    const label = cleanTextForLabel(node);
    return (
      <Pressable key={key} accessibilityRole="button" accessibilityLabel={node.attributes['aria-label'] ?? label} style={[tag === 'button' ? styles.button : styles.pressable, style]} onPress={() => openPress(node, navigation)} disabled={node.attributes.disabled !== undefined}>
        {children}
      </Pressable>
    );
  }
  if (tag === 'a') {
    const label = cleanTextForLabel(node);
    return <Pressable key={key} accessibilityRole="link" accessibilityLabel={node.attributes['aria-label'] ?? label} style={[styles.pressable, style]} onPress={() => openPress(node, navigation)}>{children}</Pressable>;
  }

  const headingLevel = /^h[1-6]$/.test(tag) ? Number(tag[1]) : 0;
  const textStyle = [
    style,
    headingLevel ? styles[`heading${headingLevel}` as keyof typeof styles] : null,
    tag === 'p' ? styles.paragraph : null,
    tag === 'small' ? styles.small : null,
    tag === 'strong' || tag === 'b' ? styles.bold : null,
    tag === 'em' || tag === 'i' ? styles.italic : null,
    tag === 'label' ? styles.label : null,
    tag === 'button' ? styles.buttonText : null,
  ] as const;

  // RN cannot place Views inside Text. Inline spans remain text-only when possible.
  if (headingLevel || tag === 'p' || tag === 'small' || tag === 'strong' || tag === 'em' || tag === 'b' || tag === 'i' || tag === 'span' || tag === 'label' || tag === 'code' || tag === 'abbr' || tag === 'time') {
    if (node.children.every(child => child.kind !== 'element' || !['img', 'input', 'textarea', 'select', 'button', 'a', 'br', 'hr', 'video', 'iframe'].includes(child.tag))) {
      return <Text key={key} style={textStyle}>{children}</Text>;
    }
  }

  const gradient = gradientFor(className);
  const containerStyle = [styles.container, style, tag === 'main' ? styles.main : null, tag === 'header' ? styles.header : null, tag === 'footer' ? styles.footer : null, tag === 'nav' ? styles.nav : null];
  if (gradient) {
    return <LinearGradient key={key} colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={containerStyle}>{children}</LinearGradient>;
  }
  return <View key={key} style={containerStyle}>{children}</View>;
}

export default function NativeDesignScreen({ screen, navigation }: { screen: DesignScreen; navigation?: Navigation }) {
  const bodyStyle = styleFor(screen.body) as ViewStyle;
  return (
    <SafeAreaView style={styles.page}>
      <ScrollView style={styles.scroll} contentContainerStyle={[styles.scrollContent, bodyStyle]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {renderChildren(screen.body, navigation ?? null)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 24 },
  container: {},
  text: { color: COLORS.text, fontSize: 14, lineHeight: 21 },
  icon: { marginHorizontal: 2 },
  pressable: {},
  button: { minHeight: 44, minWidth: 44, borderRadius: 999, backgroundColor: COLORS.primaryContainer, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, alignSelf: 'flex-start' },
  buttonText: { color: COLORS.white, fontWeight: '700', textAlign: 'center' },
  main: {},
  header: {},
  footer: {},
  nav: {},
  heading1: { color: COLORS.text, fontSize: 28, lineHeight: 34, fontWeight: '800', marginVertical: 8 },
  heading2: { color: COLORS.text, fontSize: 22, lineHeight: 28, fontWeight: '800', marginVertical: 7 },
  heading3: { color: COLORS.text, fontSize: 18, lineHeight: 24, fontWeight: '800', marginVertical: 6 },
  heading4: { color: COLORS.text, fontSize: 16, lineHeight: 22, fontWeight: '700', marginVertical: 4 },
  heading5: { color: COLORS.text, fontSize: 14, lineHeight: 20, fontWeight: '700', marginVertical: 4 },
  heading6: { color: COLORS.text, fontSize: 12, lineHeight: 18, fontWeight: '700', marginVertical: 4 },
  paragraph: { color: COLORS.muted, fontSize: 14, lineHeight: 21, marginVertical: 4 },
  small: { color: COLORS.muted, fontSize: 11, lineHeight: 16 },
  bold: { fontWeight: '800' },
  italic: { fontStyle: 'italic' },
  label: { color: COLORS.text, fontSize: 12, lineHeight: 18, fontWeight: '700' },
  horizontalRule: { height: 1, backgroundColor: COLORS.outlineVariant, marginVertical: 8 },
  lineBreak: { height: 8, width: '100%' },
  image: { width: '100%', height: 160, borderRadius: 12, backgroundColor: COLORS.surfaceHigh },
  input: { minHeight: 48, minWidth: 120, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.outlineVariant, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, color: COLORS.text, marginVertical: 4 },
  textArea: { minHeight: 96, textAlignVertical: 'top' },
  select: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.outlineVariant, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  selectText: { color: COLORS.text, flex: 1 },
  checkbox: { width: 22, height: 22, borderRadius: 5, borderWidth: 1.5, borderColor: COLORS.outline, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surface },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: COLORS.outline, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surface },
  checkedInput: { backgroundColor: COLORS.primaryContainer, borderColor: COLORS.primaryContainer },
  checkMark: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.white },
  invisible: { opacity: 0 },
  rangeTrack: { height: 4, borderRadius: 2, backgroundColor: COLORS.surfaceHighest, justifyContent: 'center', minWidth: 120 },
  rangeThumb: { width: 18, height: 18, borderRadius: 9, backgroundColor: COLORS.primaryContainer, position: 'absolute' },
  fileInput: { minHeight: 96, borderWidth: 1, borderStyle: 'dashed', borderColor: COLORS.outlineVariant, borderRadius: 12, padding: 16, alignItems: 'center', justifyContent: 'center' },
});
