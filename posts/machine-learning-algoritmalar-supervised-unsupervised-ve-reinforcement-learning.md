Maşın öyrənmə algoritmaları:

- Supervised Learning (Rəhbərli Öyrənmə)
- Unsupervised Learning (Rəhbərsiz Öyrənmə)
- Semi-supervised Learning (Yarı Rəhbərli Öyrənmə)
- Reinforcement Learning

## Supervised Learning — Rəhbərli Öyrənmə

Bu öyrənmə üsulunda, train datası “label” (etiket) məlumatını özündə saxlayır. Modelin həll verməsi üçün model inkişafında nəticələri bilinən datalar istifadə edilir. Bunun sayəsində model təməl alınaraq datasetlər içərisində mövcud olmayan dataları təxmin edilməsinə imkan yaradılır.

Daha yaxşı başa düşmək üçün belə izah edək. Əlimizdə 5 tələbəbinin ortalama dərsə girmə saatı və həmin o dərsdən aldıqları imtahan nəticələri olsun. Bu 5 tələbənin dərslərə gəlmə saatı ilə imtahan nəticələri arasında bir model quraq və dərsi yeni alan bir tələbənin dərsə gəlmə saatını hesablayaraq ortalama imtahan qiymətinin neçə olacağını təxmin edək.

```
dərsə girmə saatı  = [[1.6], [1.65], [1.7], [1.73], [1.8]]
imtahan nəticələri = [[60], [65], [72.3], [75], [80]]
```

Burada açığlayıcı dəyişkənlər dərsə girmə saatları və hədəf dəyişkənlər isə imtahan nəticələridir.

Qurulan sadə reqressiya modeli ilə artıq yeni tələbələrin dərsə qatılma saatları girilərək tələbələrin alacağı ortalama qiyməti təxmin etmək mümkün olacaqdır.

```
dərsə girmə saatı  = 1.5, 1.85
imtahan nəticələri = 50.0, 90.0
```

![21](/posts/images/1797372215754-21.png)


*Dərs saatları və qiymətlərin qrafiki*

Bu rəhbərli öyrənəməyə aid istifadə edilən sadə bir öyrənmə üsulu idi. Təməlində bütün rəhbərli öyrənmə algoritmaları bu çalışma məntiqinə sahibdir.

Ən çox istifadə olunan Supervised (Rəhbərli) Öyrənmə alqoritmaları bunlardır:

- k-Nearest Neighbors KNN (Ən Yaxın Qonşu)
- Artificial Neural Network ANN
- Support Vector Machine SVM
- Decision Trees DTs
- Linear Regression
- Lojistik Regresyon

## Unsupervised Learning — Rəhbərsiz Öyrənmə

Rəhbərsiz öyrənmə metodunda label (etiket) məlumatı yoxdur. Datasetlərdəki komponentlər ilə əlaqələri və ya qrupları aşkar etmək məqsədi daşıyır. Məsələn; 10 kompüter alacaqsınız və büdcəniz məhduddur. Tutaq ki, siz texnologiya mağazasına erkən getmisiniz və kompüter qiymətləri haqqında heç bir məlumat ala bilmirsiniz. Bununla belə, hər bir kompüterin ətraflı xüsusiyyətləriniz var. Bu vəziyyətdə nə edərdiniz?

Rəhbərsiz Öyrənmə üsulu ilə siz aparat və proqram xüsusiyyətlərini nəzərə alaraq qiymət proqnozları (etiketləri) qurmağa başlayırsınız. Bunlar hədəf dəyişənin yəni nəticələrin mövcud olmadığı hallardır. Qısaca rəhbərsiz öyrənmədə nəticə məlumatlarından istifadə edilmir və ya nəticə məlumatları olmayan datasetlər üçün istifadə edilir.


![22](/posts/images/1797372224875-22.png)


Ən çox istifadə olunan Unsupervised (Rəhbərsiz) Öyrənmə alqoritmaları bunlardır:

- Clustering
- Association Rules
- Principal Component Analysis (PCA)

## Semi-supervised Learning — Yarı Rəhbərli Öyrənmə

Giriş kimi verilən məlumatlar böyük miqdarda etiketlənməmiş (unlabeled) datlardan və az miqdarda etiketlənmiş (labeled) məlumatlardan ibarətdir. Bu üsul ümumiyyətlə etiketlənmiş məlumatların az olduğu və etiketlənməmiş məlumatların asanlıqla əldə oluna bildiyi hallarda faydalıdır.


![23](/posts/images/1797372235025-23.png)


## Reinforcement Learning (Əlavəli Öyrənmə (?))

Bu, ətraf mühiti dərk edə bilən və təkbaşına qərar verə bilən bir sistemin məqsədinə çatmaq üçün düzgün qərarlar verməyi necə öyrənə biləcəyini göstərir. Bu üsul tez-tez robototexnika, oyun proqramlaşdırması, xəstəliklərin diaqnozu və istehsalat fabriklərinin avtomatlaşdırılması kimi sahələrdə istifadə olunur. Reinforcement öyrənmədə təlimatçı var, lakin o, rəhbərli öyrənmədə olduğu kimi sistemə ətraflı məlumat vermir və ya verə bilmir. Əksinə, öyrənmə sistemi qərar qəbul edərkən, bu qərarın düzgün olduğu hallara görə sistemi mükafatlandırır və səhvlərə görə cəzalandırır. Məqsəd öyrənmə sisteminin sınaqdan keçirdiyi mümkün vəziyyətlərin nəticə, hədəf olub-olmadığını yoxlamaq və sınanmış bütün düzgün və ya yanlış vəziyyətləri yadda saxlamaqdır.


![24](/posts/images/1797372265357-24.png)
