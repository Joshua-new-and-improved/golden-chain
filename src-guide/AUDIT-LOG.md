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
