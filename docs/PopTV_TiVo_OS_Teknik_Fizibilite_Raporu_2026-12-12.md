# PopTV — TiVo OS Teknik Fizibilite ve Mimari Değerlendirme Raporu

**Tarih:** 12 Aralık 2026  
**Kaynak proje:** [bugrakoc/PopTV](https://github.com/bugrakoc/PopTV)  
**İncelenen dal:** `main`  
**Rapor hazırlanırken doğrulanan dal ucu:** `fd4193f7bb564360de86a9159682d6e9e049b411`  
**Durum:** Ön fizibilite ve mimari öneri; geliştirme veya gerçek cihaz yeterlilik testi yapılmamıştır.

## 1. Yönetici özeti

**Öneri: PopTV'nin Android sürümünü koruyarak, mevcut projeyi işlevsel referans alan bağımsız bir TypeScript/HTML5 uygulaması geliştirmek.**

Klasik bir port, Android'e özgü bileşenlerin büyük bölümünü değiştirmeyi gerektirecektir. Buna karşılık mevcut PopTV'nin IPTV alan bilgisi, algoritmaları, testleri ve kullanıcı deneyimi yeni uygulamanın başlangıç noktası olarak değerlidir. Bu nedenle önerilen yöntem, iş mantığının kontrollü biçimde yeniden uygulanması ve platforma bağlı katmanların yeniden tasarlanmasıdır.

TiVo OS tarafında en önemli belirsizlik programlama dili değil, genel amaçlı bir IPTV istemcisinin tarayıcı güvenlik kuralları, sınırlı depolama, cihazın medya yetenekleri ve uygulama dağıtım modeli altında çalışabilirliğidir. Bu belirsizlikler gerçek cihazda küçük bir prototiple çözülmeden kapsamlı geliştirmeye başlanmamalıdır.

Yeni uygulama için `PopTV-Web` geçici proje adı önerilmektedir. TiVo OS ilk hedef platform olur; gelecekte Samsung Tizen, LG webOS ve masaüstü tarayıcılarına uyarlama olanağı korunur. Bu, diğer platformlarda çalışacağının garantisi veya çok platformlu desteğin ilk sürüm kapsamına alınması anlamına gelmez.

## 2. İnceleme kapsamı ve yöntem

- GitHub entegrasyonu üzerinden PopTV'nin README içeriği, kaynak ağacı, modül yapısı ve test dosyalarının envanteri incelendi.
- TiVo/Xperi'nin resmi Smart TV geliştirici dokümantasyonundan uygulama modeli, güvenlik, depolama, medya oynatma, kumanda, test ve yayınlama süreçleri doğrulandı.
- Değerlendirme bir kaynak kodu denetimi veya performans ölçümü değildir. Kotlin dosyalarının tamamı satır satır incelenmedi; aktarılabilirlik değerlendirmesi dosya yapısı ve belgelenmiş davranışlara dayanır.
- Belirli bir TiVo OS televizyon modeli, firmware sürümü, gerçek IPTV sağlayıcısı ve geliştirici erişim durumu doğrulanmadı. Bu nedenle donanım ve sağlayıcı uyumluluğuna ilişkin sonuçlar koşulludur.
- GitHub reposunda değişiklik yapılmadı, yeni repo oluşturulmadı ve geliştirme başlatılmadı.

## 3. Mevcut PopTV mimarisi

PopTV, Android TV/Google TV ve Android telefonlar için Kotlin, Compose ve Media3 tabanlı bir IPTV istemcisidir. İçerik veya hazır playlist sağlamaz; kullanıcının kendi sağlayıcısına ait playlist üzerinden çalışır.

| Katman | Mevcut uygulama |
|---|---|
| `core/` | Metin normalizasyonu, doğal sıralama, URL ve arama yardımcıları |
| `domain/` | Kararlı içerik kimlikleri, izleme geçmişi, resume, yeniden bağlanma, sezon gruplandırma |
| `data/m3u/`, `data/xtream/` | Playlist ayrıştırma ve Xtream API entegrasyonu |
| `data/classify/` | İçerik tipi tespiti, isim temizleme, bölüm ayrıştırma |
| `data/epg/` | XMLTV, zaman ayrıştırma, EPG kaynak ve kanal eşleştirme |
| `data/db/`, `data/prefs/` | Room, DataStore, Android Keystore |
| `data/net/`, `data/repo/`, `data/work/` | OkHttp, repository katmanı, WorkManager |
| `data/tmdb/` | Film/dizi metadata entegrasyonu |
| `player/` | Media3, decoder seçimi, oynatma hata ve track yönetimi |
| `ui/`, `ui/phone/` | TV ve telefon arayüzleri, ViewModel, Hilt, StateFlow ve Paging |
| `app/src/test/` | Parser, sınıflandırıcı, EPG, ağ, domain ve oynatıcı davranış testleri |

Mevcut işlevler arasında canlı TV, M3U ve Xtream desteği, büyük kütüphanelerin sınıflandırılması, EPG, film/dizi kataloğu, favoriler, izleme geçmişi, resume, TMDB, kanal geçişi, altyazı ve ses parçası tercihleri bulunur. Android README'si bazı davranışların gerçek cihaz doğrulaması gerektirdiğini ayrıca belirtmektedir.

## 4. Platform karşılaştırması

TiVo OS, Chromium tabanlı Vewd Core motorunda HTML5 web uygulamaları çalıştıran Linux tabanlı bir TV işletim sistemidir [2–3]. Android APK'sının TiVo OS'a doğrudan taşınması bu uygulama modeliyle uyumlu değildir.

| Bileşen | Android PopTV | Önerilen web uygulaması |
|---|---|---|
| Dil | Kotlin | TypeScript (JavaScript'e derlenir) |
| Arayüz | Jetpack Compose | HTML5, CSS, DOM |
| Video | Media3 / ExoPlayer | Native HTML5 video; gerekirse MSE tabanlı oynatıcı |
| Kalıcı veri | Room / SQLite | IndexedDB ve sınırlı localStorage; kapasiteye göre yeniden tasarım |
| Ağ | OkHttp | Fetch API, tarayıcı CORS kuralları |
| Kimlik bilgileri | Android Keystore | Tehdit modeliyle belirlenen web saklama yaklaşımı |
| Arka plan işleri | WorkManager | Uygulama aktifken çalışan görevler; yaşam döngüsü yönetimi |
| Bağımlılık yönetimi | Hilt | Modüler TypeScript ve açık bağımlılık aktarımı |
| Kumanda | Android KeyEvent | DOM klavye olayları ve TV'ye özgü tuş eşlemeleri |
| Build | Gradle | Vite; hedef tarayıcıya uygun derleme |
| Test | JVM/JUnit | Vitest, Playwright ve gerçek TV testleri |

Kotlin/JS veya Kotlin Multiplatform saf Kotlin mantığının bir bölümünü paylaşmayı mümkün kılabilir; ancak Android'e bağlı UI, Media3, Room, OkHttp entegrasyonu ve sistem servisleri yine platforma göre değişecektir. Bu aşamada ek araç zinciri ve ortak kod mimarisi için yeterli gerekçe bulunmadığından önerilmemektedir. Bu karar bir benchmark sonucu değil, bakım maliyetini düşük tutmaya yönelik tasarım tercihidir.

## 5. PopTV'den aktarılabilecek bileşenler

Burada aktarılabilirlik, Kotlin kaynaklarının doğrudan çalıştırılması değil; algoritma, davranış, test verisi veya tasarımın yeniden kullanılabilmesidir.

| Bileşen | Aktarılabilirlik | Önerilen yöntem |
|---|---|---|
| M3U parser | Çok yüksek | Streaming/artan parçalarla ayrıştırma davranışını yeniden uygula |
| Xtream API | Yüksek | Veri modelleri ve API davranışını aktar; erişimi gerçek sağlayıcıyla doğrula |
| İçerik sınıflandırma | Çok yüksek | Heuristikleri ve öncelik sırasını aktar |
| İsim ve bölüm ayrıştırma | Çok yüksek | Türkçe/İngilizce kuralları ve uç durumları koru |
| Doğal sıralama, arama, normalizasyon | Çok yüksek | Mevcut testleri eşdeğer TypeScript testlerine dönüştür |
| XMLTV parser | Orta-yüksek | Büyük XML ve gzip dosyalarında bellek sınırlarına göre yeniden tasarla |
| EPG eşleştirme | Çok yüksek | Kanal ID, isim, bölge ve placeholder kurallarını aktar |
| TMDB | Yüksek | API uyumu, CORS ve anahtar saklamayı doğrula |
| Favoriler, geçmiş ve kararlı ID | Yüksek | Veri kimliği ve refresh sırasında koruma davranışını aktar |
| Resume / continue watching | Çok yüksek | Politika ve eşik değerlerini aktar |
| Reconnect politikası | Yüksek | Zamanlama mantığını aktar; oynatıcı olaylarına uyarlama yap |
| Track tercihleri | Orta-yüksek | Dil seçimi kurallarını koru; API ve donanım desteğine bağlı uygula |
| Kullanıcı deneyimi | Yüksek | TV odaklı navigasyon ve tasarım davranışını yeniden oluştur |
| Room / DataStore / Keystore | Düşük | Platforma göre yeni veri ve güvenlik katmanları oluştur |
| Media3 decoder ve oynatıcı entegrasyonu | Düşük | Yeni oynatıcı adaptörü; desteklenmeyen özellikleri açıkça belirt |
| Compose ve Android servisleri | Çok düşük | Yeniden yaz |

### 5.1. Öncelikli referans dosyaları

Aşağıdaki yollar `app/src/main/java/pm/koc/poptv/` dizinine göre verilmiştir:

- `data/m3u/M3uParser.kt`, `data/m3u/M3uModels.kt`
- `data/xtream/XtreamClient.kt`, `XtreamAccount.kt`, `XtreamModels.kt`
- `data/classify/ContentClassifier.kt`, `EntryMapper.kt`, `EpisodeParser.kt`, `NameCleaner.kt`
- `data/epg/EpgMatcher.kt`, `XmltvParser.kt`, `XmltvTime.kt`, `ChannelRegion.kt`, `EpgSources.kt`
- `core/TextNormalizer.kt`, `NaturalOrder.kt`, `SearchQuery.kt`, `UrlUtils.kt`, `Hashing.kt`
- `domain/StableKeyGenerator.kt`, `SeasonGrouper.kt`, `ResumePolicy.kt`, `ContinueWatching.kt`, `ReconnectPolicy.kt`
- `player/TrackDefaults.kt`, `PlaybackErrors.kt`

`app/src/test/java/pm/koc/poptv/` altındaki eşleşen testler, davranış uyumluluğunun doğrulanmasında temel alınmalıdır. Mümkünse kişisel bilgi ve gerçek sağlayıcı kimlik bilgisi içermeyen ortak test fixture'ları oluşturulmalıdır. Kotlin ve TypeScript çıktıları özellikle hash/kimlik üretimi, Unicode/Türkçe harfler, tarih-saat ve doğal sıralama açısından karşılaştırılmalıdır.

## 6. TiVo OS teknik riskleri

### 6.1. CORS, HTTP ve sağlayıcı uyumluluğu — Kritik

TiVo OS güvenlik kuralları web origin izolasyonunu zorunlu kılar [4]. HTTPS üzerinden sunulan bir web uygulamasının HTTP API erişimi engellenebilir. HTTPS kullanılması da tek başına yeterli değildir: farklı origin üzerindeki playlist, API ve EPG sunucuları uygun CORS yanıtları vermelidir. `no-cors` okunabilir playlist verisi sağlamaz ve çözüm değildir.

| Senaryo | Android | TiVo OS web uygulaması |
|---|---|---|
| HTTP M3U indirme | Mevcut uygulama destekliyor | HTTPS uygulamadan aktif mixed content engeli |
| HTTPS M3U indirme | Destekli | Sağlayıcı CORS politikasına bağlı |
| Xtream JSON API | Destekli | HTTPS, CORS ve yönlendirmelere bağlı |
| XMLTV / gzip EPG | Destekli | CORS, bellek ve ayrıştırma kapasitesine bağlı |
| Özel User-Agent / Referer | OkHttp ile kontrol edilebilir | Tarayıcı sınırlamaları; birebir eşdeğerlik yok |
| Native video URL | Media3 | Bazı doğrudan medya kaynakları CORS olmadan çalışabilir; cihaz ve kaynak testi şart |
| MSE tabanlı oynatma | Uygulanamaz (farklı mimari) | Manifest, segment ve altyazı isteklerinin CORS uyumu gerekir |

**Öneri:** Önce doğrudan, backend'siz erişimi dene. CORS veya HTTP nedeniyle yaygın sağlayıcılar çalışmıyorsa kullanıcı tarafından kontrol edilen bir yerel proxy seçeneğini ayrı bir mimari karar olarak değerlendir. Bu proxy'nin HTTPS erişimi, ağ güvenliği, kimlik bilgilerinin korunması, açık proxy/SSRF önleme ve sunucu loglarının temizlenmesi ayrıca tasarlanmalıdır. İstemciye ait public bir genel proxy varsayılan çözüm olmamalıdır. HTTPS üzerinden proxy kullanılması, proxy ile HTTP sağlayıcı arasındaki bağlantıyı kendiliğinden güvenli hale getirmez.

### 6.2. Video oynatıcı ve codec desteği — Kritik

TiVo OS hem tarayıcının yerleşik video katmanını hem MSE/EME kullanan JavaScript oynatıcılarını destekler. Resmi öneri MSE/EME tabanlı oynatıcıdır [5]; ancak native oynatma, doğrudan IPTV bağlantıları için daha düşük kaynak tüketimi ve daha az CORS bağımlılığı açısından incelenmeye değerdir.

- İlk prototipte HTML5 `<video>` ile doğrudan oynatma denenmelidir.
- HLS ve DASH için gerektiğinde Shaka Player veya uygun bir alternatif karşılaştırılmalıdır; sürekli MPEG-TS yayını desteği bunlardan otomatik olarak beklenmemelidir.
- Native medya tablosunda HLS, DASH ve belirli progressive MPEG2-TS / ISO BMFF kombinasyonları belgelenmiştir [6]. Ham canlı TS, HEVC, AC-3/E-AC-3, çoklu ses, altyazı ve HDR desteği hedef donanımda ayrıca test edilmelidir. Örneğin progressive MPEG2-TS tablosunda video için H.264 listelenmesi HEVC-TS desteğinin garanti edilemeyeceğini gösterir.
- Yazılımsal decoder seçimi, decoder fallback, passthrough, ayrıntılı stream diagnostics ve benzeri Android Media3 özelliklerinin web üzerinde birebir karşılığı olmayabilir.
- Kanal değişimi, seek, buffering, hata durumunda reconnect ve oynatıcı kaynaklarının serbest bırakılması gerçek cihazda ölçülmelidir.

**Mimari karar önerisi:** `PlayerAdapter` benzeri küçük bir arayüzle UI ve oynatıcı implementasyonunu ayır. Alternatif oynatıcıyı ancak ilk testler somut ihtiyaç gösterirse ekle.

### 6.3. Depolama, büyük kütüphaneler ve bellek — Yüksek

Resmi TiVo dokümantasyonuna göre [7]:

| Kaynak | Belgelenen kapasite |
|---|---|
| localStorage | Tüm uygulamalar için 16 MB; origin başına en fazla 10 MB |
| sessionStorage | Origin başına 10 MB, bellekte |
| IndexedDB + Cache API | Tüm uygulamaların paylaştığı 16 MB geçici havuz; uygulamaya ayrılmış kota yok |
| HTTP cache | En az 24 MB |

Geçici havuz başka uygulamaların alan ihtiyacı nedeniyle boşaltılabilir. Ayrıca ani güç kaybında yeni kaydedilmiş web storage verileri kaybolabilir. Bu limitler cihazın kullanılabilir RAM miktarını göstermez.

PopTV'nin yüz binlerce kayıtlı playlist'leri destekleme hedefi nedeniyle Room şemasını IndexedDB'ye olduğu gibi aktarmak uygun değildir.

- Büyük playlist'leri mümkün olduğunda parça parça ayrıştır; bütün metni ve büyük nesne kopyalarını aynı anda bellekte tutmaktan kaçın.
- EPG penceresini, metadata önbelleğini ve görsel yüklemelerini sınırla.
- Sanallaştırılmış liste/grid kullan; DOM'da yalnızca görünür ve yakın öğeleri oluştur.
- Favori, geçmiş, resume ve kullanıcı ayarlarını yeniden oluşturulabilir katalog/EPG verisinden ayır.
- IndexedDB'yi silinebilir önbellek olarak ele al; kota dolması ve veri kaybı durumları için toparlanma davranışı tasarla.
- Gerekirse daha büyük kütüphaneler için sunucu tarafı indeksleme veya kullanıcı kontrollü yardımcı servis değerlendirilir. Bu henüz kabul edilmiş bir gereksinim değildir.

### 6.4. Kimlik bilgileri ve uygulama güvenliği — Yüksek

Android Keystore'un sağladığı cihaz destekli anahtar korumasının web tarafında doğrudan eşdeğeri varsayılmamalıdır. Playlist URL'si kullanıcı adı ve parola içerebilir. localStorage'a açık metin yazmak veya anahtarı şifreli veriyle aynı erişilebilir depoya koymak güvenli saklama garantisi sağlamaz. Web Crypto API kullanımı da tek başına bu sorunu çözmez.

Uygulama kaynakları güvenilir HTTPS origin üzerinden sunulmalı; kimlik bilgileri telemetri, log, hata mesajı ve gereksiz üçüncü taraf isteklere dahil edilmemeli; XSS riskini azaltmak için playlist/EPG metni güvenli DOM yöntemleriyle gösterilmeli; oturum silme davranışı test edilmelidir. Kalıcı kimlik bilgisi saklama kararı M0 sonuçları ve tehdit modeliyle verilmelidir.

### 6.5. Test erişimi ve dağıtım — Kritik

TiVo'nun resmi dokümantasyonu iki geliştirme yolunu tanımlar [8]: URL Loader ile uygulama adresini gerçek TV'de açma ve Chrome DevTools ile uzaktan debug. URL Loader PIN'i ile Device Debug Certificate için Technical Account Manager ile iletişim gerekir. Bunların son kullanıcıya veya bağımsız hobi geliştiricisine açık olduğu doğrulanmamıştır.

Mağaza yayını ayrı bir onboarding ve doğrulama sürecidir [9–10]. Resmi destek adresi `developers-support@xperi.com` olarak belirtilmiştir. Uygulamanın kullanıcı tarafından sağlanan playlist'leri oynatan genel amaçlı bir IPTV istemcisi olması nedeniyle, bu tür uygulamaların kabul edilip edilmediği ve kişisel geliştirme erişiminin verilip verilmediği doğrudan TiVo/Xperi'den teyit edilmelidir.

**Ön koşul:** Hedef TV'nin marka/model/firmware bilgisi ve geliştirici erişimi netleşmeden büyük ölçekli kod üretimine geçilmemelidir. Uygulamayı normal bir masaüstü tarayıcısında çalıştırabilmek TiVo cihazında çalışabilirliğin kanıtı değildir.

### 6.6. Kumanda, yaşam döngüsü ve performans — Yüksek

TiVo TV'lerde kumanda tuşları üretici/model bazında farklılık gösterebilir; bazı sistem tuşları uygulamaya olay olarak iletilmez [11]. D-pad, OK, Back, medya tuşları, focus restoration ve kanal numarası girişleri gerçek cihazda sınanmalıdır. WorkManager benzeri sürekli arka plan görevi desteği varsayılmamalıdır. Uygulama kapanırken/arka plana geçerken durum kaydetme ve yeniden açılınca veri yenileme tasarlanmalıdır.

## 7. Önerilen teknoloji yığını

| Alan | Öneri |
|---|---|
| Dil | TypeScript, strict mode |
| UI | Vanilla TypeScript, HTML5, CSS; TV odaklı bileşenler |
| Build | Vite; gerçek cihaz Chromium sürümüne uygun JS/CSS hedefi |
| Oynatıcı | Native video ile başlangıç, gerektiğinde Shaka Player vb. |
| Depolama | localStorage + IndexedDB, ölçülen kapasite ve güvenlik politikasına bağlı |
| Büyük veri | Parçalı ayrıştırma; gerekirse Web Workers (gerçek cihaz desteği koşuluyla) |
| Test | Vitest, Playwright, fiziksel TV üzerinde kabul testleri |
| Backend | Başlangıçta yok; veri erişimi veya kapasite engeli kanıtlanırsa yeniden değerlendir |

React/Vue gibi bir framework teknik olarak kullanılabilir. İlk tercih olan vanilla TypeScript düşük bağımlılık, sade build ve TV performansını kontrol etme kolaylığı içindir; framework kullanımı mutlak biçimde yasaklanması gereken bir seçenek değildir. Vite veya test araçlarının güncel sürümlerinin hedef motorla uyumlu çıktı üretmesi konfigürasyon ve cihaz testiyle doğrulanmalıdır.

### 7.1. Önerilen repo yapısı

```text
PopTV-Web/
├── src/
│   ├── core/
│   ├── domain/
│   ├── data/
│   │   ├── m3u/
│   │   ├── xtream/
│   │   ├── epg/
│   │   ├── tmdb/
│   │   └── storage/
│   ├── player/
│   ├── platform/
│   │   ├── browser/
│   │   └── tivo/
│   └── ui/
├── tests/
├── index.html
├── package.json
└── vite.config.ts
```

Bu yapı bir taslak olup tüm klasörlerin ilk günden açılmasını gerektirmez. Platform adaptörleri gerçek ihtiyaç ortaya çıktıkça eklenmelidir. Ortak iş mantığı doğrudan DOM, storage veya TiVo'ya özel API'lere bağımlı olmamalıdır. Kullanıcı arayüzü ve veri katmanı arasında gereksiz soyutlama oluşturulmamalıdır.

Android ve web sürümleri bağımsız release döngülerine sahip olmalı; davranış sözleşmeleri ve test fixture'ları iki sürüm arasında gerektiğinde senkronize edilmelidir. Android reposu fork edilmemeli veya web portu uğruna yeniden yapılandırılmamalıdır; mevcut proje referans olarak korunmalıdır.

## 8. M0 — Fizibilite prototipi ve karar kapısı

İlk işlevsel çalışma küçük bir test sayfası olmalıdır; henüz tam uygulama geliştirme değildir. Yalnızca yetkili test yayınları ve kullanıcı tarafından kullanılmasına izin verilen sağlayıcı kaynakları tercih edilmelidir.

| ID | Test | Başarı ölçütü |
|---|---|---|
| F01 | Hedef cihaz ve erişim | Model/firmware belirlenir; URL Loader veya resmi geliştirici erişimiyle sayfa açılır |
| F02 | Runtime | User-Agent, temel JS/CSS özellikleri, Fetch, storage, MSE ve worker desteği kaydedilir |
| F03 | M3U erişimi | HTTP/HTTPS ve yönlendirme senaryolarında okunabilir playlist veya açık hata elde edilir |
| F04 | Xtream | Yetkili test hesabıyla JSON API, HTTPS/CORS ve kimlik bilgisi davranışı doğrulanır |
| F05 | XMLTV | Düz XML ve gzip kaynakları indirilir, ayrıştırılır; CORS ve bellek sorunları kaydedilir |
| F06 | Native video | HLS, ham canlı TS ve VOD örnekleri açılır; ses/görüntü ve hata durumu kaydedilir |
| F07 | Alternatif player | Gerekiyorsa aynı yayınlarla MSE yaklaşımı karşılaştırılır |
| F08 | Medya özellikleri | H.264/HEVC, AAC/AC-3/E-AC-3, seek, track ve altyazılar fixture bazında denenir |
| F09 | Kanal geçişi ve reconnect | Tekrarlı kanal değişiminde kaynaklar bırakılır; bağlantı kesintisinden toparlanma gözlenir |
| F10 | Kumanda | D-pad, OK, Back, medya ve varsa rakam/kanal tuşları; focus davranışı test edilir |
| F11 | Storage | Kota, yazma, normal kapanış, yeniden açılış ve cache kaybı davranışı ölçülür |
| F12 | Ölçek | Örneğin 10k/50k/100k sentetik kayıtla ayrıştırma, arama, gezinme ve bellek davranışı ölçülür |
| F13 | Güvenlik | Kullanıcı bilgileri loglara sızmaz; logout ve URL giriş yöntemleri doğrulanır |
| F14 | Dağıtım | Kişisel kullanım ve genel IPTV istemcisinin yayınlama koşulları TiVo'dan teyit edilir |

Ölçümler cihaz, firmware, kaynak biçimi ve uygulama sürümü ile birlikte saklanmalıdır. Kesin gecikme/RAM kabul eşikleri henüz belirlenmemiştir; hedef cihazın ilk ölçümlerine göre belirlenmelidir. Bir özellik test edilemediyse PASS değil NOT TESTED olarak raporlanmalıdır.

### 8.1. M0 sonrası karar

- **GO — Backend'siz:** Cihaz erişimi sağlanmış; hedef playlist/API erişimi ve temel yayınlar gerçek cihazda çalışıyor; kaynak tüketimi kabul edilebilir.
- **Koşullu GO — Yardımcı servis gerekli:** Cihazda uygulama ve temel oynatma çalışıyor, fakat gerekli sağlayıcı uyumu veya büyük veri yönetimi için yardımcı servis gerekiyor. Ek karmaşıklık, güvenlik ve kullanım maliyeti ayrıca onaylanmalıdır.
- **NO-GO / ertelenmiş:** Geliştirici erişimi elde edilemiyor, zorunlu yayın biçimleri çalışmıyor veya ihtiyaç duyulan dağıtım yolu mümkün değil. Engel çözülmeden tam uygulama geliştirilmemelidir.

## 9. Taslak geliştirme yol haritası

Aşağıdaki sıra öneridir, onaylanmış uygulama planı değildir. M0 sonucu kapsamı ve sıralamayı değiştirebilir.

| Aşama | İçerik |
|---|---|
| M0 | TiVo erişimi, sağlayıcı, oynatma, depolama ve kumanda fizibilitesi |
| M1 | Temel web uygulaması, test altyapısı, focus ve navigasyon |
| M2 | M3U/Xtream entegrasyonu, sınıflandırma, hata yönetimi |
| M3 | Canlı TV, video adaptörü, kanal geçişi ve reconnect |
| M4 | Film/dizi kataloğu, sezon/bölüm gruplandırma, sanallaştırılmış listeler |
| M5 | XMLTV ve EPG eşleştirme, program rehberi |
| M6 | Favoriler, geçmiş, resume, continue watching, veri kaybından toparlanma |
| M7 | TMDB, ses/altyazı tercihleri ve cihazın desteklediği gelişmiş özellikler |
| M8 | Performans, dayanıklılık, gerçek cihaz uyumluluğu ve güvenlik testleri |
| M9 | Kararlı sürüm ve uygun dağıtım/yayınlama süreci |

Her aşamada mevcut PopTV davranışları referans alınmalı, ancak Android'e özgü işlevlerin birebir korunması zorunlu kabul edilmemelidir. Sadelik, güvenilirlik ve gerçek cihazdaki kullanılabilirlik, teorik özellik eşitliğinin önünde tutulmalıdır.

## 10. Alternatif stratejilerin değerlendirilmesi

| Strateji | Avantaj | Dezavantaj | Karar önerisi |
|---|---|---|---|
| Kotlin'i satır satır JS'ye çevirmek | İlk bakışta hızlı görünür | Android varsayımlarını taşır; mimari ve uyumluluk borcu | Önerilmez |
| Kotlin/JS veya KMP | Bazı saf iş mantığı paylaşılabilir | Ek build ve platform adaptasyonu karmaşıklığı; sınırlı doğrudan kazanç | Şimdilik önerilmez |
| PopTV'yi göz ardı ederek sıfırdan yazmak | Tam tasarım özgürlüğü | Çözülmüş IPTV sorunları ve testler yeniden üretilir | Önerilmez |
| Referans temelli TypeScript yeniden geliştirme | Alan bilgisi ve testler korunur; platforma uygun tasarım | İki ayrı implementasyonun bakım maliyeti | **Önerilen** |

## 11. Nihai değerlendirme

PopTV'de mevcut olan parser, sınıflandırma, EPG eşleştirme, kimlik üretimi ve izleme politikaları yeni uygulamaya önemli ölçüde değer katabilir. Bu bileşenleri yeniden kullanmanın en düşük karmaşıklıklı yolu Kotlin kodunu çalıştırmaya çalışmak değil, davranışlarını TypeScript'te yeniden oluşturup mevcut testlerle doğrulamaktır.

Buna karşılık uygulamanın gerçekten kullanılabilir olup olmayacağını belirleyecek unsurlar TiVo OS'a geliştirici erişimi, sağlayıcıların CORS/HTTPS uyumu, medya oynatma desteği ve sınırlı depolamadır. Bu nedenle ilk adım repo açıp bütün uygulamayı yazmak değil, M0 fizibilitesinin tamamlanmasıdır.

**Karar talebi:** Referans temelli web uygulaması yaklaşımı ve önce M0 fizibilitesi yapılması değerlendirilmeli; teknoloji yığını ve yol haritası sonuçlara göre kesinleştirilmelidir. Bu rapor herhangi bir geliştirme, yayınlama veya repo değişikliği için onay yerine geçmez.

## 12. Kaynaklar

Aşağıdaki bağlantılar inceleme tarihi itibarıyla kullanılan kaynaklardır. TiVo dokümantasyonu zaman içinde değişebilir.

1. [PopTV GitHub reposu](https://github.com/bugrakoc/PopTV) — [README](https://github.com/bugrakoc/PopTV/blob/main/README.md), [kaynak ağacı](https://github.com/bugrakoc/PopTV/tree/main/app/src), [testler](https://github.com/bugrakoc/PopTV/tree/main/app/src/test). Rapor sırasında doğrulanan main dal ucu: [fd4193f](https://github.com/bugrakoc/PopTV/commit/fd4193f7bb564360de86a9159682d6e9e049b411).
2. [TiVo — Introduction](https://developers.tivo.com/smart-tv/intro)
3. [TiVo — TiVo OS Browser](https://developers.tivo.com/smart-tv/tivo-os-browser-overview)
4. [TiVo — Security](https://developers.tivo.com/smart-tv/security)
5. [TiVo — Choosing a Video Player](https://developers.tivo.com/smart-tv/choosing-a-video-player)
6. [TiVo — Media Streaming](https://developers.tivo.com/smart-tv/media-streaming)
7. [TiVo — Storage and Cookies](https://developers.tivo.com/smart-tv/storage-cookies)
8. [TiVo — Debugging Tools](https://developers.tivo.com/smart-tv/debugging)
9. [TiVo — How to Submit Your App](https://developers.tivo.com/smart-tv/how-to-submit)
10. [TiVo — App Onboarding Process](https://developers.tivo.com/smart-tv/onboarding-process)
11. [TiVo — Remote Control and Input](https://developers.tivo.com/smart-tv/input-handling)
12. [TiVo — User Agent](https://developers.tivo.com/smart-tv/user-agent)
