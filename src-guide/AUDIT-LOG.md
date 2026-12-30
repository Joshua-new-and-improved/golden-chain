# Content audit, 26-27 December 2026

Machine checks (scripts kept in the session, results recorded here)
- Douay-Rheims text: structure of all 73 books. Fixed: Psalm 9 vv. 22-39 (Hebrew Ps 10), Psalm 113 second half (vv. 9-26), Proverbs 12:11-12; matching World English Bible chapters.
- Commentary notes: Haydock and Fathers realigned to the Douay verse numbers (about 950 notes in 30 chapters).
- Lectionary 2026-2035: 186 wrong verse ranges fixed. All first readings, second readings and Gospels (3,379 days) then matched a published index of the lectionary; Sunday psalms matched; 59 days matched the USCCB page for the day.
- Quotations: about 10,600 extracted from the app and compared with the Douay, World English Bible, Haydock, the Catechism, the Summa, the New Advent Fathers, Vatican II, Trent, Vatican I, about 60 papal documents, the Code of Canon Law and Aquinas in English and Latin. About 200 corrections. Verse apologetics (62 studies) compared the same way: 10 corrections.
- Bible references: 8,384 references all exist; 1,087 quotations with a reference checked.
- Summa: 3,908 citations point to existing articles; 599 quotations with an article number checked.
- Catechism: 1,204 citations checked against the paragraph text.
- Hebrew (115), Greek (967), Latin (565) words and phrases attested in the source texts.
- 73 DOIs and 115 journal citations; statistics compared with 70 PubMed abstracts.
- Book list: 336 book references compared with Crossref and the Internet Archive; 12 dates or titles corrected. Chapter numbers inside books proved unreliable: verified ones corrected, the rest removed.
- Pictures: titles, artists and dates of all 331 pictures compared with the open data of the National Gallery of Art, the Met, Cleveland and Chicago. 33 captions and 10 attributions corrected.
- Links: 221 outside links opened. 5 dead links replaced. 48 links from lessons to the Catechism on vatican.va opened the wrong section and were corrected.
- John catena text: 30 scanning errors in the source text corrected.
- Garrigou-Lagrange and Walshe quotations in the Academy year compared with the books themselves.

Read by hand
- All sentences with a date or number (3,718), all statements attributed to a Father (738), the plain-words guide to all 1,328 chapters, every quotation with a citation that did not match by machine.

Not covered
- The Anima app in /anima.
- About 1,000 short unmatched phrases in quotation marks that are titles, objections or invented examples.
- Interpretation: explanations that quote nothing were read for errors only where they fall in the lists above.
- The English of commentary by Fathers whose works are not online in English was not compared with the original.
- Secondary books were checked for author, title, publisher and year, not read.

## 28 December 2026 · new content, 18 January – 28 February 2027
- Deeper exegesis 18 Jan – 9 Feb (80l, 80m, 80n), Heart to heart for Sundays and feasts to Ash Wednesday (80o), Academy February (81y_02).
- Every quotation marked as direct was matched word for word against the New Advent Fathers and Summa, the Catena/commentary files, or the four course books. Every Douay phrase in the verse notes was matched against the Bible text. Catechism numbers were opened and read.
- Walshe chapter VI is on Bergson; the plan had called it “Modernist religious experience”. Corrected in gen_year.py.
- Bible and Mass web pages are built by gen_pages.py (needs dump_pages_data.js first). Mass pages exist for every day that has notes. Notes on the Bible pages come only from old public-domain translations: Chrysostom, Augustine, Gregory, Basil and Cyril on that very book, the Golden Chain, Haydock and Challoner.
- OPEN: about 7,900 of the 46,000 Fathers' notes in comm/*.json have source titles in capitals and look like excerpts from modern copyrighted translations. They are not on the web pages. To be decided whether to remove them from the app.

## 30 December 2026 · commentary on every verse, St Thomas first
- Counted before the work: 35,804 Douay verses; 6,926 had no note at all, 14,585 had no Father or Golden Chain. St Thomas (Golden Chain only) stood beside about 3,100.
- St Thomas tab: 6,200 passages of the Summa (English Dominican translation) placed on 3,900 verses. A passage is placed only when the words quoted match the Douay or World English Bible text of the verse. Where the verse is cited in an objection, the objection is shown with St Thomas's reply. Left out: II-II q.10 a.8-12, q.11 a.3-4, q.64 a.2-4, q.154 a.5, 11, 12; I q.92 a.1, q.99 a.2; III q.27 a.2 (before the dogma of the Immaculate Conception), q.28 a.4; some Supplement questions on impediments and on hell.
- Link from every verse of the 21 books he commented on to the right lecture at aquinas.cc (Latin and English). Lecture ranges come from matching the Latin lemmas to the Vulgate, checked against the English edition for 8 books, and 15 random lectures of the others opened on aquinas.cc: 11 exact, 4 off by one to three verses at the edge of a lecture.
- Philippians and Philemon: his lectures in short, in our own words, written from the Latin (digest.py). Next: the other letters, John, Matthew, Job, Psalms 1-54, Isaiah, Jeremiah, Lamentations.
- Golden Chain: missing openings on Matthew 1:1 (31 notes) and Mark 1:1 (4 notes) added; John 1:1, 1:3, 1:4 and 1:14 added to the verse panel; Luke 12:49-53, missing in the copy used, translated from the Latin (13 notes; the last note, Bede's, left out and one of Ambrose shortened). Section labels corrected in Matthew 5, 14-19, 21, 24, 27, Mark 8 and 9, Luke 2 and 9, John 6, 19, 21 (they followed King James numbering or stopped short).
- Fathers: 5,194 passages added from the Ante-Nicene and Nicene and Post-Nicene Fathers, placed by the same word match, for verses with fewer than four notes. Chosen by a program; samples read, not every one.
- Verses on which nothing was found (6,331, mostly lists, laws and narrative in the Old Testament) now say so and open the nearest note.
- All 35,804 verses opened by machine: every one shows something, no errors.
- Commentary files split into 256 smaller ones (about 450 KB at most, except single long chapters).
- About 7,900 notes with source titles in capitals look like modern translations. Joshua decided on 30 December 2026 to leave them as they are.

## 30 December 2026 · St Thomas on Hebrews in short
- All 13 chapters, 303 verses, 129 sections, about 16,000 words, in our own words (digest_heb.py), written from the Latin text of the lectures.
- Checked by machine: every verse is covered once; every phrase in quotation marks compared with the Douay text of the verse, and what differed corrected or shown to be his Latin reading or another book; every Father he is said to quote is named in the Latin of that chapter; all 303 verses opened in the app and the whole text shown.
- Chapters 8, 9 and 10 were compared line by line with the Latin a second time; small corrections there and in 11. Chapters 1-7, 12 and 13 were written straight from the Latin and not compared a second time.
- Two notes of our own, marked as such: on who wrote the letter (1:1), and that suffering is not always a punishment (12:5-8).
- Left out: his divisions of the text, chains of Scripture references, variant readings, and side questions such as the furniture of the tabernacle, which sacraments can be repeated, and how angels are sent.
- The edition of the Latin used leaves out part of some Scripture quotations; where a sentence depended on one, the meaning was taken from the rest of the sentence.
