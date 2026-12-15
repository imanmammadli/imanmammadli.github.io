Machine Learning (Maşın Öyrənməsi) həm təhsil həm iş sahəsində komputer elmləri, komputer mühənisliyi və data elmi kimi sahələrin bir alt parçasıdır. Açıqca programlanmış təlimarlar yerinə datalardan öyrənəbilən modellərdən, sistemlərdən ibarətdir.

Statistika isə Riyaziyyatın bir alt budağıdır.

Daha yaxşı anlamaq üçün bir model üstündən misal çəkək. Bir statistikaçı və machine learning developer tərəfindən eyni model necə açıqlanır.

**Machine Learning Developer:** Bir modelə a, b və c (bunlar random məlumatlardır) verildikdə, istənəni yəni Y-ni təxmin etmək 85% doğrudur.

**Statistikaçı:** Bir modelə a, b və c verildikdə, Y-ni təxmin etmək 85% doğrudur və eyni nəticəni eyni şərtlər altında yəqin ki %90 əldə edəcəksiniz.

Bu iki düşüncə arasında fərq nədir? Machine Learning Developer sözü gedən modelin datalar üzərində yaxşı performans verəcəyini düşünür. Statistikaçı isə məsələyə daha diqqətli yanaşır. Yənin 85%-lik bir nəticədəki dataları təkrar verildiyində bu nəticənin 90% ehtimal ilə təkrarlanabiləcəyini düşünür. Yəni statistikaçı modelin performansını diqqətə almağa çalışır. Bu nəticənin sadəcə bəlli bir örnəklə olabiləcəyini düşünür. Statistikaçı modelin ümumi etibarlılığını və güvənliyini diqqətə alaraq, statistik nəticənin (85%) random olmadığına 90% ehtimalla təminat verməyə çalışır.

## Məqsəd Fərqlilikləri

Maşın öyrənmə və statistika arasında böyük fərqlərdən biri məqsədləridir. Maşın öyrənmə modelləri mümkün olduğu qədər doğru nəticələr yəni doğru təxminlər etmək üçün qurulur.

Statistik modellər isə dəyişənlər arasında olan əlaqələr haqqında nəticə çıxarmaq üçün qurulur. Əslində bir çox statistik model təxminlər edəbilsədə, güclü nəticələr çıxarmaq üçün dəyişənlər arsında ki əlaqələri incələyir.

Nəticə olaraq maşın öyrənməsi və statistika müxtəlif məqsədlərə xidmət edir. Maşın öyrənməsi ümumiyyətlə ən yaxşı nəticələri (proqnozları) verməyə çalışır, statistikanın isə nəticə çıxarmaq və dəyişənlər arasında əlaqələri başa düşmək kimi daha ümumi məqsədləri var.

## Gələcək prognozlar

Maşın öyrənməsi gələcəyə proqnozlar verməyə çalışır ama statistik modellər dəyişənlər arasındakı əlaqələri izah etməyi hədəfləyir. Hər iki yanaşma müxtəlif suallara cavab verir. Məqsədlərdən asılı olaraq onlara üstünlükləri müzakirə ediləbilər.

## Data həcmi

Maşın öyrənmə modellərdə performansın yaxşı olması üçün statistik modellərdən daha çox dataya ehtiyac duyur. Təbii ki istisnalar burada da var, statistik modellərdən əldə edilən nəticələr kiçik həcmli datalarda problem yarada bilər (N < 30; asimptotik nəzəriyyə) və bəzən maşın öyrənmə modelləri kiçik datalar üzərində yaxşı proqnozlar verə bilir.

Maşın öyrənmə və statistika arasındaa bu özəlliklər kimi bir çox özəlliklər var.

Ümumi mətni yığcamlaşdırmaq üçün aşağıdakı tabloya baxıb fərqləri görək.

| ML və Statistika Qarşılaştırması | Maşın Öyrənmə | Statistika |
|---|---|---|
| **Tərif** | Qaydalara əsaslanan, verilənlərdən öyrənilə bilən bir alqoritmdir. | Proqnozların niyə və necə edildiyini müəyyən etmək üçün olan ehtiyacdır. |
| **Məqsəd** | Gələcək proqnozlar vermək və ya mövcud vəziyyəti anlamaq | Dəyişənlər arsında ki əlaqələri incələyir. |
| **Fərziyələr** | Fərziyələr azdır. | Fərziyələr vardır. |
| **Kənar və Əksik Dəyərlər** | Təsiri güclü olmaz | Əksik dəyərlərdən çox təsirlənər. Statistika üçün data keyfiyyəti çox önəmlidir. |
| **Təməllər** | Komputer və Data Elminin bir budağıdır | Riyaziyyat elminin budağıdır |
| **Data** | Böyük datasetlər | Daha az parametr, orta və kiçik ölçülü datasetlər |
| **Model** | Qarmaşıq Modellər | Sadə Modellər |

## Classification (Sinifləndirmə)

Maşın öyrənməsində dəyişən məlumatları (values) özündə cəmləşdirən train values toplusu əsasında dəyişənlərin hansı kateqoriyalar çoxluğuna aid olduğunu müəyyən etmə prosesidir.

Classification problemləri üçün bəzi nümunələr bunlardır:

- 2023-cü il siyasi seçimlərdə qaliblərin proqnozlaşdırılması.
- Müxtəlif çiçək növlərinin sinifləndirilməsi

İki siniflləndirmə olan problemi iki sinifli classification (binary classification) deyilir. İkidən çox sinfi olanlara classification (Multiclass classification) deyilir. Classification probleminin nəticəsi, dəyişənin yer aldığı proqnozlaşdırıcı sinfi göstərən diskret qiymətdir. Classification probleminin nəticəsi müəyyən bir sinfə aid olma ehtimalını göstərən davamlı qiymət ola bilər.

## Regression (Reqressiya)

Reqressiya dəyişənlər arasında səbəb əlaqəsini təxmin etməklə gələcəyi proqnozlaşdırmağa kömək edən statistik yanaşmadır. Müşahidənin aid olduğu sinfi proqnozlaşdıran classification-dan fərqli olaraq, reqressiya davamlı çıxış dəyişəninə çevrilir.

Reqressiya problemləri üçün bəzi nümunələr bunlardır:

- Növbəti il üçün məhsulun satış həcminin proqnozlaşdırılması
- Növbəti həftə üçün temperaturun proqnozlaşdırılması

## Clustering (Klasterləşmə-Gruplaştırma)

Klasterləşdirmə oxşar məlumatları grafikdə nöqtələr ilə bir birinə yaxın göstərməkdə və nöqtələri intuitiv qruplara qruplaşdırmağa kömək edir. Datasetləri klasterləşdirmə, verilənlərin təbii klasterlərə necə təşkil olunduğunu anlamağa kömək edir.

Klasterləşmə problemləri üçün bəzi nümunələr bunlardır:

- Hansı tip izləyicilər, hansı film janrlarını sevir.
- Hansı maşınlar eyni ölkədə satışda uğursuz oldu.
