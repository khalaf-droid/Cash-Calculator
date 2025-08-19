document.addEventListener("DOMContentLoaded", () => { // هستنى لحد ما عناصر الصفحة (DOM) كلها تجهز قبل ما أتعامل معاها

    // عناصر الإدخال (الـ inputs) — كل سطر بيجيب عنصر من الصفحة بالـ id بتاعه عشان أستخدمه
    const et500 = document.getElementById('et500');   
    const et200 = document.getElementById('et200');   
    const et100 = document.getElementById('et100');   
    const et50  = document.getElementById('et50');
    const et20  = document.getElementById('et20');    
    const et10  = document.getElementById('et10');    
    const et5   = document.getElementById('et5');     
    const et1   = document.getElementById('et1');    

    // عناصر عرض القيمة (الـ spans) — دول اللي هنكتب جواهم قيمة الصف بعد الضرب
    const txt500 = document.getElementById('txt500'); 
    const txt200 = document.getElementById('txt200'); 
    const txt100 = document.getElementById('txt100'); 
    const txt50  = document.getElementById('txt50');  
    const txt20  = document.getElementById('txt20');  
    const txt10  = document.getElementById('txt10');  
    const txt5   = document.getElementById('txt5');   
    const txt1   = document.getElementById('txt1');  

    // عناصر إجمالي الفلوس
    const txtFinalCash = document.getElementById('txtFinalCash');               // هيعرض المجموع بالأرقام
    const txtFinalCashInWords = document.getElementById('txtFinalCashInWords'); // هيعرض المجموع بالكلام (حروف)
    const btnReset = document.getElementById('btnReset');                       // زرار إعادة التعيين

    // مصفوفات للتجميع والتنظيم — تسهّل اللف على العناصر حسب الفهرس بدلاً من تكرار الكود
    const cashInputs = [et500, et200, et100, et50, et20, et10, et5, et1];       // كل الـ inputs
    const cashTexts  = [txt500, txt200, txt100, txt50, txt20, txt10, txt5, txt1]; // كل الـ spans المقابلة
    const denomination = [500, 200, 100, 50, 20, 10, 5, 1];                     // قيم الفئات حسب نفس الترتيب

    // ربط حدث "input" بكل حقل — كل ما المستخدم يغيّر رقم، نحسب الصف ونجدد الإجمالي
    cashInputs.forEach((input, index) => {               // هنعدّي على كل input مع فهرسه
        input.addEventListener('input', () => {          // أول ما القيمة تتغير
            calculateRow(index);                         // احسب قيمة الصف ده (عدد * فئة)
            totalCash();                                 // وبعدها حدّث الإجمالي كله
        });
    });

    // دالة حساب قيمة صف واحد
    function calculateRow(index) {                                        // بتستقبل فهرس الصف
        const count = parseInt(cashInputs[index].value, 10) || 0;         // حوّل المدخل لعدد صحيح، ولو فاضي/مش رقم خليه 0
        const rowValue = count * denomination[index];                     // اضرب العدد في قيمة الفئة
        cashTexts[index].textContent = rowValue;                          // اعرض الناتج في الـ <span> بتاع الصف
    }

    // دالة حساب الإجمالي لكل الصفوف
    function totalCash() {
        let totalCashValue = 0;                                           // مبدئياً المجموع بصفر

        cashTexts.forEach((text) => {                                     // لف على كل الـ spans
            totalCashValue += parseInt(text.textContent, 10) || 0;        // زوّد المجموع بقيمة الصف (ولو فاضي خليه 0)
        });

        txtFinalCash.textContent = "Total Cash : " + totalCashValue;      // اعرض المجموع بالأرقام
        txtFinalCashInWords.textContent =                                   // واعرضه بالكلام
            "Total Cash in words: " + convertToWords(totalCashValue);
    }

    // ربط زرار Reset بالدالة اللي تصفر القيم
    btnReset.addEventListener("click", clearData); // لما ندوس على الزرار ننده على clearData

    function clearData() {                                               // الدالة اللي بتصفّر الدنيا
        cashInputs.forEach((input) => {                                  // لف على كل الحقول
            input.value = "";                                            // فضّي الحقل
        });

        cashTexts.forEach((text) => {                                    // لف على كل نتايج الصفوف
            text.textContent = 0;                                        // رجّعها لصفر
        });

        txtFinalCash.textContent = "Total Cash: 0";                      // رجّع إجمالي الأرقام لصفر
        txtFinalCashInWords.textContent = "Zero";                        // ورجّعه بالكلام "Zero"
    }

    // فاليديشن: منع إدخال قيم سالبة أو نص — هنا بنضيف "input" تاني مخصوص للتحقق
    cashInputs.forEach((input) => {                                      // هنضيف لسنر فاليديشن لكل حقل
        input.addEventListener("input", () => {                          // كل تغييرة هنتحقق
            const value = parseInt(input.value, 10);                     // حوّل القيمة لعدد صحيح
            if (isNaN(value) || value < 0) {                             // لو مش رقم أو سالب
                input.value = "";                                        // امسح الإدخال
            }
        });
    });
    // ملاحظة: الليسنر بتاع الفاليديشن مضاف "بعد" ليسنر الحساب، فلو كتبت رقم سالب
    // الأول بيتحسب، بعدين الفاليديشن بيمسحه. لو عايز تمنع السالب من الأساس،
    // ممكن تضيف min="0" في الـ <input> في HTML، أو تشغّل الفاليديشن قبل الحساب.

    // تحويل الأرقام لكلمات (إنجليزي بسيط لحد آلاف)
    function convertToWords(number) {
        const units = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]; // الأحادى
        const teens = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"]; // من 10 لـ 19
        const tens  = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]; // العشرات المركبة

        if (number === 0) return "zero";                   // حالة خاصة لو المجموع صفر

        let words = "";                                    // هنكون فيها الجملة بالكلمات

        if (Math.floor(number / 1000) > 0) {               // لو فيه آلاف
            words += convertToWords(Math.floor(number / 1000)) + " thousand "; // نكتب جزء الآلاف وندي باقي الرقم للدالة تاني (تقسيم)
            number %= 1000;                                 // خلى number باقي بعد ما شلنا الآلاف
        }

        if (Math.floor(number / 100) > 0) {                // لو فيه مئات
            words += units[Math.floor(number / 100)] + " hundred "; // نكتب عدد المئات + كلمة hundred
            number %= 100;                                  // خلى number باقي العشرات والآحاد
        }

        if (number > 0) {                                  // لو لسه فيه جزء متبقّي أقل من 100
            if (number < 10) {                             // من 1 لـ 9
                words += units[number];                    // خده من مصفوفة الآحاد
            } else if (number < 20) {                      // من 10 لـ 19
                words += teens[number - 10];               // خده من مصفوفة الـ teens
            } else {                                       // 20، 30، 40 ... مع الآحاد
                words += tens[Math.floor(number / 10)];    // اكتب العشرات
                if (number % 10 > 0) {                     // لو فيه آحاد بعد العشرات
                    words += " " + units[number % 10];     // ضيفها
                }
            }
        }

        return words.trim();                                // رجّع النص بعد ما نشيل أي مسافات زيادة في الآخر
    }
}); // نهاية الـ DOMContentLoaded — كده كل التعريفات شغّالة بعد تحميل عناصر الصفحة

