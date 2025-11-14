/**
 * Zemta İnşaat & Hafriyat - Content Constants
 * Turkish text content for services, projects, blog posts, testimonials, FAQs, and timeline
 */

/**
 * @type {import('./types').Service[]}
 */
export const SERVICES = [
  {
    id: 'cevre-duzenleme',
    title: 'Çevre Düzenleme',
    description: 'Yaşam alanlarınızı estetik ve fonksiyonel bir şekilde yeniden şekillendiriyoruz. Modern peyzaj mimarisi anlayışımızla, doğal ve yapay unsurları bir araya getirerek size özel, sürdürülebilir ve göz alıcı mekanlar yaratıyoruz.',
    benefits: ['Estetik Değer Artışı', 'Fonksiyonel Alan Kullanımı', 'Doğal Yaşam Alanları', 'Mülk Değerinde Artış'],
    faq: [{ question: 'Proje süresi ne kadar?', answer: 'Projenin büyüklüğüne ve detaylarına bağlı olarak süre değişmektedir. Ortalama bir proje 2-4 hafta sürer.' }],
    imageUrl: 'https://images.unsplash.com/photo-1523741543342-1a2e3831832c?w=1200&h=800&fit=crop&q=80',
  },
  {
    id: 'peyzaj',
    title: 'Peyzaj Tasarımı',
    description: 'Hayalinizdeki bahçeyi ve dış mekanları yaratıyoruz. Bitki seçiminden sert zemin uygulamalarına, aydınlatmadan su ögelerine kadar her detayı sizin için planlıyor ve uyguluyoruz.',
    benefits: ['Kişiye Özel Tasarımlar', 'Sürdürülebilir Bitkilendirme', 'Dört Mevsim Canlı Bahçeler', 'Profesyonel Uygulama'],
    faq: [{ question: 'Hangi bitkileri kullanıyorsunuz?', answer: 'Bölgenin iklimine ve toprak yapısına uygun, az bakım gerektiren yerel ve adapte olmuş bitkileri tercih ediyoruz.' }],
    imageUrl: 'https://images.unsplash.com/photo-1615529182902-95764824a18f?w=1200&h=800&fit=crop&q=80',
  },
  {
    id: 'drenaj',
    title: 'Drenaj Sistemleri',
    description: 'Arazi ve binalarınızdaki fazla su problemlerine kalıcı çözümler sunuyoruz. Yüzey ve yeraltı drenaj sistemleri ile suyun doğru şekilde yönetilmesini sağlayarak, yapılarınızı ve peyzaj alanlarınızı koruyoruz.',
    benefits: ['Su Baskınlarını Önleme', 'Yapı Temelini Koruma', 'Toprak Erozyonunu Engelleme', 'Sağlıklı Bitki Gelişimi'],
    faq: [{ question: 'Drenaj sistemi gerekli mi?', answer: 'Eğer arazinizde su birikintileri oluşuyor veya bodrum katınızda nemlenme varsa, profesyonel bir drenaj sistemi şarttır.' }],
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=800&fit=crop&q=80',
  },
  {
    id: 'sulama',
    title: 'Otomatik Sulama Sistemleri',
    description: 'Yeşil alanlarınızın ihtiyacı olan suyu, doğru zamanda ve doğru miktarda vererek su tasarrufu sağlayan modern sulama sistemleri kuruyoruz. Akıllı kontrol üniteleri ile bitkilerinizin her zaman sağlıklı kalmasını sağlıyoruz.',
    benefits: ['%70\'e Varan Su Tasarrufu', 'Zaman ve Emekten Tasarruf', 'Dengeli ve Düzenli Sulama', 'Uzaktan Kontrol İmkanı'],
    faq: [{ question: 'Sistem bakımı gerektirir mi?', answer: 'Evet, en iyi performans için sistemin yılda en az bir kez kontrol edilmesi ve kışa hazırlık bakımı yapılması önerilir.' }],
    imageUrl: 'https://images.unsplash.com/photo-1525286299469-8b2b39c5b2a0?w=1200&h=800&fit=crop&q=80',
  },
  {
    id: 'izolasyon',
    title: 'Bina Taban İzolasyonu',
    description: 'Binalarınızın temelini suya ve neme karşı koruyarak, yapı ömrünü uzatan ve sağlıklı yaşam alanları sunan temel izolasyon uygulamaları yapıyoruz. En son teknoloji malzemelerle kesin çözüm sunuyoruz.',
    benefits: ['Su Sızıntılarını Engeller', 'Bina Ömrünü Uzatır', 'Nem ve Küfü Önler', 'Enerji Verimliliği Sağlar'],
    faq: [{ question: 'İzolasyon ne kadar sürer?', answer: 'Yapının büyüklüğüne ve temel durumuna bağlı olarak genellikle 3 ila 7 gün arasında tamamlanır.' }],
    imageUrl: 'https://images.unsplash.com/photo-1517983688138-08527995f5a8?w=1200&h=800&fit=crop&q=80',
  }
];

/**
 * @type {import('./types').Project[]}
 */
export const PROJECTS = [
  {
    id: 'villa-bahcesi',
    title: 'Bursa Modern Villa Bahçesi',
    category: 'Peyzaj',
    description: 'Bursa\'nın seçkin bir bölgesinde yer alan modern villanın bahçesi, minimalist ve fonksiyonel bir anlayışla tasarlandı. Projede özel tasarım oturma alanları, modern su ögesi ve yerel bitki dokusu kullanıldı.',
    images: [
        'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&h=900&fit=crop&q=80', 
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=900&fit=crop&q=80', 
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=900&fit=crop&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=800&fit=crop&q=80',
  },
  {
    id: 'site-peyzaji',
    title: 'Nilüfer Konutları Site Peyzajı',
    category: 'Çevre Düzenleme',
    description: 'Geniş bir alana yayılan konut sitesinin ortak alanları, sosyal donatılar ve çocuk oyun alanları ile zenginleştirildi. Sürdürülebilir peyzaj ilkeleriyle tasarlanan projede, su tasarruflu otomatik sulama sistemleri kuruldu.',
    images: [
        'https://images.unsplash.com/photo-1479839672679-a46483c0f748?w=1200&h=900&fit=crop&q=80', 
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=900&fit=crop&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=800&fit=crop&q=80',
  },
  {
    id: 'fabrika-drenaj',
    title: 'Organize Sanayi Fabrika Drenajı',
    category: 'Drenaj',
    description: 'Üretim tesisinin çevresinde ve temelinde biriken suların tahliyesi için kapsamlı bir yeraltı drenaj sistemi projesi başarıyla tamamlandı. Bu sayede üretim sahası ve depolama alanları güvence altına alındı.',
    images: ['https://images.unsplash.com/photo-1631856858695-961d58546b5e?w=1200&h=900&fit=crop&q=80'],
    coverImage: 'https://images.unsplash.com/photo-1567954970774-58d6aa6c50dc?w=800&h=800&fit=crop&q=80',
  },
  {
    id: 'park-sulama',
    title: 'Kent Parkı Otomatik Sulama',
    category: 'Sulama Sistemleri',
    description: 'Şehrin en büyük parkının tüm yeşil alanları için akıllı ve uzaktan kontrol edilebilir bir otomatik sulama ağı kuruldu. Proje, belediyenin su ve bakım maliyetlerinde önemli ölçüde tasarruf sağladı.',
    images: [
        'https://images.unsplash.com/photo-1599395360352-52019798a72a?w=1200&h=900&fit=crop&q=80', 
        'https://images.unsplash.com/photo-1542882294-42416b043e0f?w=1200&h=900&fit=crop&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1596567181290-78a05b19b8ba?w=800&h=800&fit=crop&q=80',
  },
  {
    id: 'temel-izolasyon',
    title: 'Tarihi Bina Temel İzolasyonu',
    category: 'İzolasyon',
    description: 'Tarihi bir yapının temelleri, binanın orijinal dokusuna zarar vermeden en modern tekniklerle suya karşı izole edildi. Bu hassas çalışma ile tarihi miras gelecek nesillere aktarıldı.',
    images: [
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&h=900&fit=crop&q=80', 
        'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&h=900&fit=crop&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1519724100696-6e7c873f11f5?w=800&h=800&fit=crop&q=80',
  },
  {
    id: 'kamu-alani',
    title: 'Belediye Meydan Projesi',
    category: 'Çevre Düzenleme',
    description: 'Şehir merkezindeki atıl bir alan, modern ve yaşayan bir meydana dönüştürüldü. Proje kapsamında sert zemin uygulamaları, kent mobilyaları, bitkilendirme ve aydınlatma çalışmaları yapıldı.',
    images: [
        'https://images.unsplash.com/photo-1543057852-8b143a5325ba?w=1200&h=900&fit=crop&q=80', 
        'https://images.unsplash.com/photo-1533229382250-953533a01a4a?w=1200&h=900&fit=crop&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1519010470956-6d877008eaa4?w=800&h=800&fit=crop&q=80',
  },
];

/**
 * Initial comments for blog posts
 * @type {import('./types').Comment[]}
 */
const initialComments = [
  { 
    id: 1, 
    author: 'Ayşe Yılmaz', 
    text: 'Çok bilgilendirici bir yazı olmuş, teşekkürler!', 
    timestamp: '2 gün önce', 
    replies: [
      { id: 3, author: 'Zemta Admin', text: 'Değerli yorumunuz için teşekkür ederiz Ayşe Hanım.', timestamp: '1 gün önce' }
    ]
  },
  { 
    id: 2, 
    author: 'Mehmet Kaya', 
    text: 'Bu konuyu merak ediyordum, aydınlatıcı oldu.', 
    timestamp: '3 gün önce' 
  }
];

/**
 * @type {import('./types').BlogPost[]}
 */
export const BLOG_POSTS = [
  {
    id: 'peyzajda-dogru-bitki-secimi',
    title: 'Peyzajda Doğru Bitki Seçiminin Püf Noktaları',
    category: 'Peyzaj',
    author: 'Furkan Uçak',
    date: '15 Temmuz 2024',
    excerpt: 'Bahçenizin dört mevsim canlı ve sağlıklı kalması için bölgenizin iklimine ve toprak yapısına uygun bitkileri nasıl seçeceğinizi öğrenin...',
    content: 'Doğru bitki seçimi, başarılı bir peyzaj tasarımının temel taşıdır. Sadece estetik değil, aynı zamanda sürdürülebilirlik ve bakım kolaylığı açısından da büyük önem taşır. İklim koşulları, toprak türü, güneşlenme süresi gibi faktörler göz önünde bulundurulmalıdır. Yerel bitki türlerini tercih etmek, hem su tüketimini azaltır hem de yerel ekosistemi destekler.',
    imageUrl: 'https://images.unsplash.com/photo-1520092352425-9699925a2b67?w=1200&h=800&fit=crop&q=80',
    comments: initialComments,
  },
  {
    id: 'drenajin-onemi',
    title: 'Yapı Sağlığı İçin Drenajın Hayati Önemi',
    category: 'Drenaj',
    author: 'Zemta Ekibi',
    date: '02 Temmuz 2024',
    excerpt: 'Binalarınızı ve arazinizi suyun yıkıcı etkilerinden nasıl koruyabilirsiniz? Etkili bir drenaj sisteminin faydalarını ve uygulama yöntemlerini inceliyoruz.',
    content: 'Su, bir yapının en büyük düşmanlarından biridir. Temelde biriken su, donma-çözülme döngüleri ile betona zarar verir, taşıyıcı sistemin korozyona uğramasına neden olur ve iç mekanlarda nem, küf gibi sağlık sorunlarına yol açar. Profesyonelce tasarlanmış bir drenaj sistemi, bu riskleri ortadan kaldırarak yapınızın ömrünü uzatır ve değerini korur.',
    imageUrl: 'https://images.unsplash.com/photo-1434070215431-7a6aa4564858?w=1200&h=800&fit=crop&q=80',
    comments: [],
  },
  {
    id: 'akilli-sulama',
    title: 'Akıllı Sulama Sistemleri ile Su ve Para Tasarrufu',
    category: 'Sulama Sistemleri',
    author: 'Furkan Uçak',
    date: '21 Haziran 2024',
    excerpt: 'Teknoloji sayesinde bahçe bakımını nasıl kolaylaştırabilirsiniz? Otomatik ve akıllı sulama sistemlerinin çalışma prensipleri ve avantajları bu yazıda.',
    content: 'Geleneksel sulama yöntemleri hem zahmetli hem de israfa yol açabilir. Akıllı sulama sistemleri ise hava durumu verilerini, toprağın nem seviyesini ve bitkilerin su ihtiyacını analiz ederek sadece gerektiği zaman ve miktarda sulama yapar. Bu sayede %70\'e varan su tasarrufu sağlamak mümkündür. Ayrıca, siz tatildeyken bile bitkilerinizin sulanmasını garanti altına alır.',
    imageUrl: 'https://images.unsplash.com/photo-1632831201214-9b6b78338c4b?w=1200&h=800&fit=crop&q=80',
    comments: [],
  }
];

/**
 * @type {import('./types').Testimonial[]}
 */
export const TESTIMONIALS = [
  {
    id: '1',
    author: 'Ahmet Çelik',
    company: 'Çelik Konutları Site Yönetimi',
    quote: 'Zemta İnşaat, sitemizin tüm peyzaj ve çevre düzenleme işlerini beklentilerimizin çok ötesinde bir profesyonellikle tamamladı. Ortak alanlarımız artık çok daha değerli ve kullanışlı. Kendilerine teşekkür ederiz.',
  },
  {
    id: '2',
    author: 'Elif Sönmez',
    company: 'Villa Sahibi',
    quote: 'Bahçemizdeki su birikintisi sorununu kökünden çözdüler. Drenaj sistemi kurulumu sırasında gösterdikleri titizlik ve temiz çalışmalarından dolayı çok memnun kaldık. Artık bahçemizin keyfini endişesizce çıkarıyoruz.',
  },
  {
    id: '3',
    author: 'Mustafa Aydın',
    company: 'Aydın Tekstil A.Ş.',
    quote: 'Fabrikamızın temel izolasyonu için Zemta İnşaat ile çalıştık. Sürecin başından sonuna kadar bilgilendirme ve uygulama konusunda son derece profesyonel bir hizmet aldık. Kesinlikle tavsiye ederim.',
  },
  {
    id: '4',
    author: 'Zeynep Kurtuluş',
    company: 'Mimar',
    quote: 'Bir projemde peyzaj uygulaması için Zemta ile işbirliği yaptık. Tasarımımıza sadık kalarak harika bir iş çıkardılar. Teknik bilgileri ve çözüm odaklı yaklaşımları sayesinde projemiz değer kazandı.',
  }
];

/**
 * @type {import('./types').FAQItem[]}
 */
export const FAQ_ITEMS = [
  {
    id: 'faq1',
    question: 'Fiyat teklifi almak için ne yapmalıyım?',
    answer: 'İletişim sayfamızdaki formdan, telefon numaramızdan veya e-posta adresimizden bize ulaşarak projeniz hakkında bilgi verebilirsiniz. Uzman ekibimiz en kısa sürede yerinde keşif yaparak size özel bir teklif hazırlayacaktır.',
  },
  {
    id: 'faq2',
    question: 'Hangi bölgelere hizmet veriyorsunuz?',
    answer: 'Merkezimiz Bursa Osmangazi\'de olmakla birlikte, başta Bursa ve çevre iller olmak üzere Türkiye\'nin birçok bölgesindeki projelere hizmet vermekteyiz. Projenizin lokasyonu için bizimle iletişime geçebilirsiniz.',
  },
  {
    id: 'faq3',
    question: 'Kullandığınız malzemeler garantili mi?',
    answer: 'Evet, tüm projelerimizde kullandığımız malzemeler, üretici firmaların garantisi altındadır ve TSE gibi kalite standartlarına uygundur. Ayrıca, işçiliğimiz de firmamızın garantisi altındadır.',
  },
  {
    id: 'faq4',
    question: 'Peyzaj bakım hizmeti de sunuyor musunuz?',
    answer: 'Evet, tamamladığımız peyzaj projeleri için isteğe bağlı olarak periyodik bakım hizmetleri de sunuyoruz. Bu hizmet kapsamında budama, gübreleme, ilaçlama ve sulama sistemi kontrolü gibi işlemler yer almaktadır.',
  },
  {
    id: 'faq5',
    question: 'Proje sürecinde bilgilendirme yapılıyor mu?',
    answer: 'Kesinlikle. Projenin her aşamasında sizi düzenli olarak bilgilendiriyoruz. Şeffaf bir iletişimle, sürecin her adımından haberdar olmanızı sağlıyoruz.',
  }
];

/**
 * @type {import('./types').TimelineEvent[]}
 */
export const TIMELINE_EVENTS = [
    { year: '2000', title: 'Kuruluş ve İlk Adımlar', description: 'Zemta İnşaat, Furkan Uçak liderliğinde Bursa\'da kuruldu. Hafriyat ve temel kazı işleriyle sektöre sağlam bir giriş yaptı.' },
    { year: '2005', title: 'Hizmet Alanının Genişlemesi', description: 'Hafriyat işlerindeki başarısını peyzaj ve çevre düzenleme hizmetleriyle birleştirerek, müşterilerine entegre çözümler sunmaya başladı.' },
    { year: '2010', title: 'İlk Büyük Ölçekli Proje', description: 'Bursa\'da büyük bir konut sitesinin tüm altyapı, drenaj ve peyzaj işlerini başarıyla tamamlayarak sektördeki yerini sağlamlaştırdı.' },
    { year: '2015', title: 'Teknolojik Yatırımlar', description: 'Makine parkurunu modern ve çevre dostu araçlarla yeniledi. Otomatik sulama sistemleri ve modern izolasyon teknikleri konusunda uzmanlaştı.' },
    { year: '2020', title: 'Kurumsal Kimlik ve Büyüme', description: 'Artan proje hacmi ve müşteri portföyü ile kurumsal yapısını güçlendirdi. Kalite yönetimi ve iş güvenliği standartlarını en üst seviyeye çıkardı.' },
    { year: '2024', title: 'Geleceğe Yatırım', description: 'Sürdürülebilirlik ve ekolojik dengeyi ön planda tutan projelere odaklanarak, "Toprağa değer, geleceğe yön verir" sloganıyla sektörde öncü olmaya devam ediyor.' }
];
