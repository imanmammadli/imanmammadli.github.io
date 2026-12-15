Öncəliklə Machine Learning nədir və necə təsəvvür edəbilərik? Ən sadə şəkildə başa salmağa çalışdım.

Öncəliklə suala cavab verəbimək üçün öyrənəbilmə və öyrənməyin məqsədinə nəzər salaq. Öyrənmə, insanı dünyamızda bəlkə də kainatımızda digər canlılardan üstün varlıq edən bir davranış və düşünməsinə səbəb olaq xarakterik bir özəllikdir. Nəsildən nəsilə yayılan praktiki və şifahi bilgilər eyni zamanda insanın həyatda qalmasında birincil səbəblərindən olmuşdur. Öyrənilən bu bilgilər isə insan zəkasının və davranışının bünövrəsini təşkil edir.

Daha sonrasında bu davranışların və bilgilərin digər nəsillərə ötürülməsi, fərqliliklərin araşdırılması, düzgün olanı tapmaq və açıqlamaq, sübut etmək üçün məntiq çərçivəsində öyrənmə şəkilləri, yolları qurulur. Bilgilər artdıqca isə bu yollar dəyişdirilir, düzgün olmayan bilgilər atılır və köhnə öyrənmə yolları inkişaf etdirilir.

İnsan təbiətində olduğu kimi elmi sahələrdə də, araştırmalarda da olan, bilgini və bilinəni inkişaf etdirmə yolları bir öyrənmə yolu sayılır. Bu yollar əslində bir modeldir.

Modellər öyrənmə fenomenini əlində olan məlumatlar (data) ilə reallaşdırır. Əldə olan məlumatların böyüməsi, təhlil edilə bilməyəcək qədər artması, yeni məlumat və bilgilərin emal ediməsi vəya saxlanılması bizim bu öyrənmə işini kompyterlərə gördürməyi tələb edir. Bu prosesə isə Machine Learning Azərbaycan dilində isə Maşın Öyrənilməsi deyilir.

Machine Learning datalardan modellərin ön layihələndirilməsi (data preprocessing), analiz edilməsi və proqnozlaşdırılması üçün effektiv algoritmaların hazırlanması ilə məşğul olur.

Machine Learning alqoritmləri və texnikaları statistika və statistik öyrənmə, siqnal və görüntülərin işlənməsi, kompüter elmləri, məlumatların öyrənilməsi, bioinformatika və digər sənaye sahələri kimi bir çox biznes tərəfindən istifadə olunur.

Machine Learning yeni bir termin kimi bilinir ama kökəni İkinci Dünya Savaşına dayanır. 1950-də Alan Turing tərəfindən təməli atılır. O Turing Testi adında bir test hazırlayaraq komputerin insan zəkanı keçib keçməyəcəyini görmək istədi. Onun testi uğurlu oldu. İlk chatbot olan Eugene Turing-in testini keçdi və bu proyekt tarixə ilk öyrənə bilən neural networks olaraq tarixə keçdi.

Daha sonralar isə KNN (k ən yaxın qonşu) algoritması və bundan sonra bu kimi bir çox maşın öyrənmə algoritmaları ortaya çıxdı. Bu gün data kütləsinin həcminin artması, təkmilləşdirilmiş algoritmalar və daha güclü kompüter avadanlıqlarının olması süni intellekt texnologiyalarının ciddi yol qət etməsinə səbəb olub.

Machine Learning — Maşın Öyrənmə (bundan sonra bu ifadə istifadə ediləcəkdir)

Maşın Öyrənmə olduqca qarışıq bir sahədir. Riyazi formullar, statistik teorilər və s. amma bu məqalədə sizə olduqca sadə və anlaşılabiləcək bir dildə anlatmağa çalışacam.

Gəlin ən sadə dil ilə məsələyə belə baxaq. Siz bir funksiya fikirləşin, bildiyimiz ən sadə funksiya. Məsələn F(x) = x + 7 burada x bizim datamız olsun. x istədiyimiz rəqəmi verə bilərik. Gəlin bunlara inputlar deyək. İlk inputumuz 6 olsun və bu rəqəmi x-a yerləşdirək. Nəticədə 13 output-nu əldə edirik. Bu bu şəkildə davam edəcək bir diagramdır.

Analaya bilmək üçün daha bir məsələ deyək. Siz program təminatçısısınız yəni programist. Sizdən işlədiyiniz bir şirkətin zərərini hesaplayan bir program istəyirlər. İlk öncə zərərin necə hesaplandığını öyrənməlisiniz. Bildiyimiz kimi qazanc — xərclər bizə zərərliliyi verəcək. Siz ilk öncə datanı əldə etməlisiniz yəni inputları daha sonra isə bir sonraki input olan zərərləri. Qazanclardan zərərləri çıxan bir program yazdınız və bu uğurla işlədi. Qarşınızda əldə etdiyiniz zərərlilik nəticəsi bir output-dur.

Son illərdə, ənənəvi öyrənmə yerinə data və output-lar ilə birlikdə bir model meydana qoyma yanaşması daha populardır. Maşın öyrənməsi olaraq bilinən bu öyrənmədə, proqrama dataları vermək əvəzinə output-ları bəsləyən modellər hazırlanır.

Klassik proqramlaşdırmada data və yazılan program (algoritma və ya model) bir output çıxararkən, maşın öyrənməsində data və output bir algoritma yaradır.

Qeyd etdiyimiz misaldan yola çıxsaq. Bizim programistimiz zərərin necə olduğunu bilmir. Amma biz ona outputu yəni zərərliliyi və inputları (qazanclar və xərclər) yəni dataları verərək zərərliliyi necə hesaplandığını özünün tapmasını istəyirik.

Funksiyə ilə başa salacaq olsaq. Riyazi hesaplamada sizə 13, 7 və x dəyəri olan 6 verilib. İndi isə sizdən 6 və 7 dən necə 13 almaq olar onu öyrənməyiniz tələb olunur.

![1](/posts/images/1797371847239-1.png)

Nəticə: bir şeylərin öyrənilməsi davranışlar ilə yox davranışlarının nəticəsində olur.

Öyrənməni və maşın öyrənməni sadə bir şəkildə anlamağa çalışdıq. İndi isə maşın öyrənmənin necə və hansı algoritmalar ilə işlədiyini və necə qərar verdiyini anlamağa və izah etməyə çalışaq.

Maşın öyrənmə algoritmaları bir neçə başlığa ayrılır. Bunlar:

Supervised Learning
Unsupervised Learning
Semi-supervised Learning
Overfitting
Underfitting
Bias — Variance Tradeoff
