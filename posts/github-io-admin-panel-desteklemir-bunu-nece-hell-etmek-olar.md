GitHub Pages pulsuzdur, sürətlidir və portfolio saytı üçün idealdır. Amma bir çatışmazlığı var: **admin paneli yoxdur**. WordPress-dəki kimi daxil olub "Yeni yazı" basmaq mümkün deyil. Hər dəyişiklik üçün HTML faylını açmaq, redaktə etmək, commit və push etmək lazımdır.

Bu yazıda öz saytım üçün bu problemi necə həll etdiyimi, arxitekturanı və ən vacibi, təhlükəsizlik tərəfini qısaca izah edirəm.

## Problem niyə var?

GitHub Pages **statik** hostinqdir. O, yalnız repodakı faylları (HTML, CSS, JS) olduğu kimi paylayır. Arxada server, verilənlər bazası və ya giriş sistemi yoxdur. Admin panelin isə adətən məhz bunlara ehtiyacı olur: yazını harasa saxlamalı və kimin yazdığını yoxlamalıdır.

## Həll ideyası

Serverə ehtiyac yoxdur, çünki **GitHub-ın özü server rolunu oynaya bilər**. GitHub-ın API-si var və onunla brauzerdən birbaşa repoya fayl yazmaq, yəni commit etmək olur. Deməli admin panel də sadə bir statik səhifə ola bilər:

1. Yazını admin səhifəsində yazıram.
2. "Yayımla" basanda səhifə GitHub API vasitəsilə yazını repoya commit edir.
3. GitHub Pages yeni commit-i görür və saytı 1-2 dəqiqəyə yenidən qurur.
4. Yazı saytda görünür.

## Arxitektura

```
 Brauzer (admin/index.html)
        │  token + yazı
        ▼
 GitHub REST API  ──►  repo: posts/yazi.md + posts/index.json  (commit)
                                   │
                                   ▼
                          GitHub Pages build
                                   │
                                   ▼
             blog.html  ◄── posts/index.json + .md faylları oxuyur
```

**Fayl quruluşu:**

- `admin/index.html`: admin panel. Başlıq, tarix, teqlər, Markdown redaktoru, canlı önizləmə və şəkil yükləmə buradadır.
- `posts/index.json`: bütün yazıların siyahısı (başlıq, tarix, qısa təsvir, teqlər, qaralama olub-olmaması).
- `posts/*.md`: hər yazının mətni ayrıca Markdown faylıdır.
- `blog.html`: ictimai blog səhifəsi. JSON-u oxuyur, Markdown-u HTML-ə çevirir və göstərir.

**Bir yazı = bir commit.** Yazı yadda saxlananda `.md` faylı, yenilənmiş `index.json` və əlavə olunmuş şəkillər **tək commit**-də göndərilir. Bunun üçün GitHub-ın aşağı səviyyəli Git Data API-sindən (blobs → tree → commit → ref) istifadə etdim. Nəticədə yarımçıq vəziyyət yaranmır. Məsələn, yazı faylının əlavə olunub siyahının yenilənmədiyi hal mümkün olmur. Repo tarixçəsi də səliqəli qalır.

**Verilənlər bazası yoxdur.** Bütün məzmun Git-də saxlanılır. Bu o deməkdir ki, hər yazının tam tarixçəsi var, silinmiş yazını belə geri qaytarmaq olur. Üstəlik hamısı pulsuzdur.

## Giriş və təhlükəsizlik

Admin səhifəsi açıqdır, ünvanını bilən hər kəs onu aça bilər. Amma bu problem deyil, çünki **əsl qoruma səhifənin gizli olması yox, tokendir**. Tokensiz panel sadəcə boş bir formadır.

Giriş üçün GitHub-ın **fine-grained personal access token** növündən istifadə edirəm. Əsas qaydalar:

- **Minimum icazə.** Token yalnız bir repoya bağlıdır və yalnız `Contents: Read and write` icazəsi var. O, mənim digər repolarıma, hesab ayarlarıma və ya başqa heç nəyə toxuna bilməz.
- **Müddətli token.** Token müəyyən tarixdə avtomatik bitir. Oğurlansa belə, ömrü məhduddur.
- **Token repoda saxlanmır.** O, yalnız brauzerin `localStorage`-ında qalır və koda heç vaxt yazılmır.
- **Giriş zamanı yoxlama.** Panel daxil olanda tokenin həqiqətən bu repoya yazma icazəsi olub-olmadığını yoxlayır.
- **XSS-ə qarşı.** Markdown-dan yaranan HTML DOMPurify ilə təmizlənir. Yazının içinə `<script>` düşsə belə, o, icra olunmur.
- **Axtarış sistemlərindən gizli.** Admin səhifəsində `noindex` var, Google onu indeksləmir.

## Hansı hallar riskli ola bilər?

Heç bir həll tam təhlükəsiz deyil. Bu arxitekturanın zəif nöqtələri bunlardır:

**1. Tokenin oğurlanması.** Ən böyük risk budur. Token kimin əlinə keçsə, saytda istədiyini dəyişə bilər. Bu, bir neçə yolla baş verə bilər:
- tokeni ekran şəklində, mesajda və ya bir faylda təsadüfən paylaşmaq;
- ortaq kompüterdə işlədib **Çıxış** etməmək, çünki token `localStorage`-da qalır;
- brauzerə quraşdırılmış zərərli genişlənmə.

*Tədbir:* token sızdığını düşünürsənsə, GitHub-da dərhal sil. Müddəti qısa saxla. Ortaq kompüterdən sonra mütləq çıxış et.

**2. Eyni domen (same-origin) riski.** Admin panel əsas saytla eyni domendədir (`imanmammadli.github.io/admin`). Bu o deməkdir ki, saytın **hər hansı** səhifəsində XSS boşluğu olsa, həmin skript `localStorage`-dakı tokeni oxuya bilər. Bu səbəbdən sayta yoxlanmamış üçüncü tərəf skriptləri əlavə etməmək vacibdir.

**3. CDN-dən yüklənən kitabxanalar.** Markdown çevirici (`marked`) və təmizləyici (`DOMPurify`) CDN-dən yüklənir. CDN və ya paket ələ keçirilsə (supply-chain hücumu), zərərli kod admin səhifəsində tokenə çata bilər. *Tədbir:* versiyaları dəqiq bərkitmək və SRI (`integrity`) hash əlavə etmək, ya da kitabxanaları birbaşa repoya yerləşdirmək. Bu, növbəti təkmilləşdirmə addımımdır.

**4. "Qaralama" əslində gizli deyil.** Repo public olduğu üçün qaralama kimi saxlanan yazılar saytda görünmür, amma **GitHub-da repoya baxan hər kəs onları oxuya bilər**. Həqiqətən məxfi mətni qaralama kimi saxlamaq olmaz.

**5. Səhv icazəli token.** Rahatlıq xatirinə "classic" token yaratmaq və ona geniş `repo` icazəsi vermək bütün repolarını riskə atır. Həmişə fine-grained və minimum icazəli token seç.

**6. Tokenin təsadüfən commit edilməsi.** Tokeni nə vaxtsa kod faylına yazıb push etsən, o, Git tarixçəsində qalır. Faylı silmək kifayət etmir. GitHub belə tokenləri çox vaxt avtomatik aşkarlayıb ləğv edir, amma buna bel bağlamaq olmaz.

## Nəticə

Server, verilənlər bazası və ödəniş olmadan, sadəcə bir HTML səhifəsi və GitHub API ilə statik sayta işlək admin panel qurmaq mümkündür. Bu yanaşma şəxsi blog və portfolio üçün çox uyğundur. Bir neçə müəllifli, ciddi giriş idarəetməsi tələb edən layihələr üçün isə real backend və ya hazır headless CMS daha düzgün seçim olar.

Ən vacib dərs: **statik saytda təhlükəsizlik tokenin necə qorunmasından asılıdır.** Minimum icazə, qısa müddət və diqqətli istifadə bu yanaşmanı kifayət qədər etibarlı edir.
