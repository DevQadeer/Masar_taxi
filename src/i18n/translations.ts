export type Language = 'en' | 'ar';
export type TripType = 'one-way' | 'round-trip';
export type VehicleId = 'sedan' | 'suv' | 'van' | 'executive';

export interface VehicleOption {
  id: VehicleId;
  capacity: string;
  maxPassengers: number;
}

export const WHATSAPP_NUMBER = '966533464822';
export const WHATSAPP_DISPLAY_NUMBER = '+966 53 346 4822';

export const VEHICLE_OPTIONS: VehicleOption[] = [
  { id: 'sedan', capacity: '1–4', maxPassengers: 4 },
  { id: 'suv', capacity: '1–6', maxPassengers: 6 },
  { id: 'van', capacity: '1–9', maxPassengers: 9 },
  { id: 'executive', capacity: '1–3', maxPassengers: 3 },
];

export interface TranslationSchema {
  dir: 'ltr' | 'rtl';
  brandName: string;
  switchLangLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageAlt: string;
  stepsTitle: string;
  steps: [string, string, string];
  formTitle: string;
  formSubtitle: string;
  tripTypeLabel: string;
  oneWay: string;
  roundTrip: string;
  pickupLabel: string;
  pickupPlaceholder: string;
  destinationLabel: string;
  destinationPlaceholder: string;
  swapLocationsAria: string;
  travelDateLabel: string;
  travelTimeLabel: string;
  returnDateLabel: string;
  passengersLabel: string;
  passengerSingular: string;
  passengerPlural: string;
  decreasePassengersAria: string;
  increasePassengersAria: string;
  vehicleLabel: string;
  vehicles: Record<VehicleId, { name: string; subtitle: string }>;
  customerNameLabel: string;
  customerNamePlaceholder: string;
  mobileLabel: string;
  mobilePlaceholder: string;
  notesLabel: string;
  notesOptional: string;
  notesPlaceholder: string;
  submitButton: string;
  requiredHint: string;
  errors: {
    pickupRequired: string;
    destinationRequired: string;
    travelDateRequired: string;
    travelTimeRequired: string;
    returnDateRequired: string;
    returnDateBeforeTravel: string;
    nameRequired: string;
    mobileRequired: string;
    mobileInvalid: string;
  };
  confirmation: {
    title: string;
    description: string;
    openWhatsApp: string;
    copyMessage: string;
    copied: string;
    editDetails: string;
    messagePreviewLabel: string;
  };
  whatsappMessage: {
    header: string;
    tripType: string;
    pickup: string;
    destination: string;
    travelDate: string;
    travelTime: string;
    returnDate: string;
    passengers: string;
    vehicle: string;
    name: string;
    mobile: string;
    notes: string;
  };
  footer: {
    directWhatsApp: string;
    copyright: string;
  };
  floatingButtons: {
    callLabel: string;
    whatsappLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    dir: 'ltr',
    brandName: 'Masar Taxi',
    switchLangLabel: 'العربية',
    heroTitle: 'Request your taxi ride directly on WhatsApp.',
    heroSubtitle:
      'Enter your pickup, destination, schedule, and vehicle preference. Your booking details are sent straight to dispatch with no account or app download required.',
    heroImageAlt: 'Silver executive sedan parked outside a modern terminal entrance',
    stepsTitle: 'How booking works',
    steps: [
      'Fill in your route, date, time, and passenger details.',
      'Select the vehicle size that fits your trip.',
      'Tap Book via WhatsApp to send your request immediately.',
    ],
    formTitle: 'Trip Details',
    formSubtitle: 'Complete the form below to send your booking request.',
    tripTypeLabel: 'Trip Type',
    oneWay: 'One-Way',
    roundTrip: 'Round-Trip',
    pickupLabel: 'Pickup Location',
    pickupPlaceholder: 'Airport terminal, hotel, or street address',
    destinationLabel: 'Destination',
    destinationPlaceholder: 'Where would you like to go?',
    swapLocationsAria: 'Swap pickup and destination',
    travelDateLabel: 'Travel Date',
    travelTimeLabel: 'Pickup Time',
    returnDateLabel: 'Return Date',
    passengersLabel: 'Passengers',
    passengerSingular: 'Passenger',
    passengerPlural: 'Passengers',
    decreasePassengersAria: 'Decrease passengers',
    increasePassengersAria: 'Increase passengers',
    vehicleLabel: 'Vehicle Type',
    vehicles: {
      sedan: { name: 'Standard Sedan', subtitle: '1–4 passengers' },
      suv: { name: 'Family SUV', subtitle: '1–6 passengers' },
      van: { name: 'Family Van', subtitle: '1–9 passengers' },
      executive: { name: 'Executive Sedan', subtitle: '1–3 passengers' },
    },
    customerNameLabel: 'Full Name',
    customerNamePlaceholder: 'Your name',
    mobileLabel: 'Mobile Number',
    mobilePlaceholder: '+966 5X XXX XXXX',
    notesLabel: 'Notes',
    notesOptional: '(Optional)',
    notesPlaceholder: 'Flight number, luggage count, child seat, or pickup gate',
    submitButton: 'Book via WhatsApp',
    requiredHint: 'Fields marked with * are required.',
    errors: {
      pickupRequired: 'Please enter a pickup location.',
      destinationRequired: 'Please enter a destination.',
      travelDateRequired: 'Please choose a travel date.',
      travelTimeRequired: 'Please choose a pickup time.',
      returnDateRequired: 'Please choose a return date for your round trip.',
      returnDateBeforeTravel: 'Return date cannot be earlier than the travel date.',
      nameRequired: 'Please enter your name.',
      mobileRequired: 'Please enter your mobile number.',
      mobileInvalid: 'Please enter a valid mobile number (at least 8 digits).',
    },
    confirmation: {
      title: 'WhatsApp booking message ready',
      description:
        'If WhatsApp did not open automatically, use the button below to send your booking details.',
      openWhatsApp: 'Open WhatsApp Chat',
      copyMessage: 'Copy Details',
      copied: 'Copied',
      editDetails: 'Edit Request',
      messagePreviewLabel: 'Prepared Message',
    },
    whatsappMessage: {
      header: 'New Taxi Booking Request',
      tripType: 'Trip Type',
      pickup: 'Pickup Location',
      destination: 'Destination',
      travelDate: 'Travel Date',
      travelTime: 'Pickup Time',
      returnDate: 'Return Date',
      passengers: 'Passengers',
      vehicle: 'Vehicle Type',
      name: 'Customer Name',
      mobile: 'Mobile Number',
      notes: 'Notes',
    },
    footer: {
      directWhatsApp: 'WhatsApp Dispatch',
      copyright: 'Masar Taxi',
    },
    floatingButtons: {
      callLabel: 'Call Now',
      whatsappLabel: 'WhatsApp Chat',
    },
  },
  ar: {
    dir: 'rtl',
    brandName: 'تاكسي مسار',
    switchLangLabel: 'English',
    heroTitle: 'احجز مشوارك مباشرة عبر واتساب.',
    heroSubtitle:
      'أدخل موقع الانطلاق والوجهة والوقت ونوع السيارة المطلوبة، وسيتم إرسال طلب الحجز فوراً عبر واتساب دون الحاجة لتسجيل حساب.',
    heroImageAlt: 'سيارة سيدان حديثة أمام مدخل مبنى عصري',
    stepsTitle: 'خطوات الحجز',
    steps: [
      'أدخل موقع الانطلاق والوجهة والتاريخ والوقت.',
      'اختر نوع السيارة وعدد الركاب المناسب لرحلتك.',
      'اضغط على احجز عبر واتساب لإرسال الطلب مباشرة.',
    ],
    formTitle: 'تفاصيل الرحلة',
    formSubtitle: 'يرجى تعبئة البيانات التالية لإرسال طلب الحجز.',
    tripTypeLabel: 'نوع الرحلة',
    oneWay: 'ذهاب فقط',
    roundTrip: 'ذهاب وعودة',
    pickupLabel: 'موقع الانطلاق',
    pickupPlaceholder: 'المطار، الفندق، أو اسم الحي والشارع',
    destinationLabel: 'الوجهة',
    destinationPlaceholder: 'إلى أين تريد الذهاب؟',
    swapLocationsAria: 'تبديل موقع الانطلاق والوجهة',
    travelDateLabel: 'تاريخ السفر',
    travelTimeLabel: 'وقت الانطلاق',
    returnDateLabel: 'تاريخ العودة',
    passengersLabel: 'عدد الركاب',
    passengerSingular: 'راكب',
    passengerPlural: 'ركاب',
    decreasePassengersAria: 'تقليل عدد الركاب',
    increasePassengersAria: 'زيادة عدد الركاب',
    vehicleLabel: 'نوع السيارة',
    vehicles: {
      sedan: { name: 'سيدان عادية', subtitle: '1–4 ركاب' },
      suv: { name: 'سيارة عائلية (SUV)', subtitle: '1–6 ركاب' },
      van: { name: 'فان عائلي', subtitle: '1–9 ركاب' },
      executive: { name: 'سيدان فاخرة', subtitle: '1–3 ركاب' },
    },
    customerNameLabel: 'الاسم الكامل',
    customerNamePlaceholder: 'اكتب اسمك',
    mobileLabel: 'رقم الجوال',
    mobilePlaceholder: '+966 5X XXX XXXX',
    notesLabel: 'ملاحظات',
    notesOptional: '(اختياري)',
    notesPlaceholder: 'رقم الرحلة الجوية، عدد الحقائب، أو تفاصيل إضافية للوصول',
    submitButton: 'احجز عبر واتساب',
    requiredHint: 'الحقول المميزة بعلامة * مطلوبة.',
    errors: {
      pickupRequired: 'يرجى إدخال موقع الانطلاق.',
      destinationRequired: 'يرجى إدخال الوجهة.',
      travelDateRequired: 'يرجى تحديد تاريخ السفر.',
      travelTimeRequired: 'يرجى تحديد وقت الانطلاق.',
      returnDateRequired: 'يرجى تحديد تاريخ العودة لرحلة الذهاب والعودة.',
      returnDateBeforeTravel: 'لا يمكن أن يكون تاريخ العودة قبل تاريخ السفر.',
      nameRequired: 'يرجى إدخال الاسم.',
      mobileRequired: 'يرجى إدخال رقم الجوال.',
      mobileInvalid: 'يرجى إدخال رقم جوال صحيح (8 أرقام على الأقل).',
    },
    confirmation: {
      title: 'رسالة الحجز جاهزة للإرسال',
      description:
        'في حال لم يفتح تطبيق واتساب تلقائياً، يمكنك الضغط على الزر أدناه لإرسال تفاصيل الحجز.',
      openWhatsApp: 'فتح محادثة واتساب',
      copyMessage: 'نسخ التفاصيل',
      copied: 'تم النسخ',
      editDetails: 'تعديل الطلب',
      messagePreviewLabel: 'نص الرسالة الجاهز',
    },
    whatsappMessage: {
      header: 'طلب حجز تاكسي جديد',
      tripType: 'نوع الرحلة',
      pickup: 'موقع الانطلاق',
      destination: 'الوجهة',
      travelDate: 'تاريخ السفر',
      travelTime: 'وقت الانطلاق',
      returnDate: 'تاريخ العودة',
      passengers: 'عدد الركاب',
      vehicle: 'نوع السيارة',
      name: 'اسم العميل',
      mobile: 'رقم الجوال',
      notes: 'ملاحظات',
    },
    footer: {
      directWhatsApp: 'واتساب الحجوزات',
      copyright: 'تاكسي مسار',
    },
    floatingButtons: {
      callLabel: 'اتصال مباشر',
      whatsappLabel: 'محادثة واتساب',
    },
  },
};
