

const patientData = []; //تعريف مصفوفة فارغة
//تحديد عناصر الجدول
    const table = document.getElementById('patientData'); //الحصول على عنصر الجدول
    const tbody = table.querySelector('tbody'); //الحصول على عنصر tbody الموجود داخل الجدول

    function addPatient() {
      //الحصول على قيم المدخلات من الحقول الموجودة في النموذج
      //تم استخدام trim() لإزالة المسافات البيضاء الزائدة من البداية والنهاية
      const id = document.getElementById('patientId').value.trim();
      const name = document.getElementById('patientName').value.trim();
      const condition = document.getElementById('patientCondition').value;
     // التحقق إذا كانت جميع القيم (id، name، و condition) موجودة
     if (patientData.some(patient => patient.id === id)) {
      alert("رقم المريض موجود مسبقًا!");
      return;
    }    
     if (id && name && condition) {
        //إضافة كائن جديد يحتوي على بيانات المريض إلى المصفوفة
        patientData.push({ id, name, condition });
        updateTable(); //يتم استدعاء الوظيفة updateTable() لتحديث عرض الجدول بالبيانات الجديدة.
        document.getElementById('patientForm').reset();// إعادة تعيين النموذج إلى حالته الافتراضية
      } else {
        alert("يرجى إدخال جميع البيانات."); //إذا لم يتم إدخال جميع البيانات، يتم عرض رسالة تنبيه للمستخدم
      }
      
    }



    function updateTable() {
      tbody.innerHTML = ""; //مسح كل محتويات tbody 
      //تكرار على كل عنصر (بيانات مريض) في الصفوفة
      patientData.forEach((patient, index) => {
        const row = document.createElement('tr'); //إنشاء عنصر صف (tr) جديد لكل مريض.
        //ملء الصف      بالبيانات  لكل مريض في خلايا (td) منفصلة.
        row.innerHTML = `
  <td>${patient.id}</td>
  <td>${patient.name}</td>
  <td>${patient.condition}</td>
  <td><button onclick="deletePatient(${index})">x </button></td>
`;

        tbody.appendChild(row); //إضافة الصف الجديد إلى tbody في الجدول.
      });
    }

    function toggleData() {
      table.classList.toggle('hidden'); //تبديل العرض/الإخفاء
    }




    function deletePatient(index) {
      patientData.splice(index, 1); // حذف العنصر من المصفوفة
      updateTable(); // تحديث الجدول
    }
    

function showhome() {
  //تحديث محتوى هذا العنصر
     document.getElementById("p1").innerHTML = "  مشفانا هو مستشفى متكامل تأسس لتلبية احتياجات المجتمع الصحية من خلال تقديم مجموعة واسعة من الخدمات الطبية. يهدف المستشفى إلى توفير رعاية صحية شاملة تركز على كل فرد في المجتمع، سواء كان في حاجة إلى علاج أو استشارة طبية. منذ بداية تأسيسه، يعمل المشفى على أن يكون رائدًا في مجال الرعاية الصحية عبر اعتماد أحدث الأجهزة والتقنيات الطبية لضمان تقديم أفضل العلاجات والخدمات. يركز المشفى أيضًا على الجودة العالية في الرعاية الطبية لضمان صحة وسلامة المرضى.";


    var readmore1 = document.getElementById('readmore1');
    
//تم استخدام هذه الوظيفة لتبديل الصنف visible على العنصر readmore1
    readmore1.classList.toggle('visible');
  

   }
   
function showambu() {
    
  
  document.getElementById("5").innerHTML = "   يتم استقبال المريض من قبل طاقم الطوارئ لتقييم الحالة بشكل سريع ودقيق.";
  document.getElementById("6").innerHTML = "    يتم استخدام أجهزة متطورة مثل تخطيط القلب والأشعة السينية لتحديد حالة المريض.  ";
  document.getElementById("8").innerHTML = " - تقديم الإسعافات الأولية . ";
  document.getElementById("9").innerHTML = "    - إجراء العمليات البسيطة في غرفة الطوارئ.  ";
  document.getElementById("10").innerHTML = "     -  نقل الحالات الحرجة إلى غرف العمليات أو وحدات العناية المركزة.  ";
 
  document.getElementById("t1").innerHTML = " الإجراءات المتبعة في حالات الطوارئ"+":";
  
var readmore = document.getElementById('readmore');
  

  readmore.classList.toggle('visible');
}

function showdoctor() {
    
  
    document.getElementById("1").innerHTML = " .	  جراحة القلب، طب الأطفال، الأمراض الباطنية، طب الأعصاب، الأورام، وغيرها من التخصصات";
    document.getElementById("2").innerHTML = "	. جميع الأطباء لدينا حاصلون على شهادات من جامعات عالمية مرموقة، مع خبرة طويلة في تقديم العلاج ";
    document.getElementById("3").innerHTML = " .	  يعمل الأطباء جنبًا إلى جنب مع فرق التمريض والأقسام الأخرى لضمان تقديم أفضل تجربة علاجية للمريض";
    document.getElementById("4").innerHTML = " . فريق الأطباء لدينا ساهم في إنقاذ آلاف الحالات الحرجة وتحقيق نسب شفاء عالية";
    document.getElementById("t1").innerHTML = ":	تخصصاتنا الطبية ";
    document.getElementById("t2").innerHTML = "	:أطباؤنا ";
    document.getElementById("t3").innerHTML = ":	روح الفريق";
    document.getElementById("t4").innerHTML = "	:قصص نجاح";
  var readmore = document.getElementById('readmore');
    
    readmore.classList.toggle('visible');
  }



  function showText(text) {
    const textContainer = document.getElementById('textContainer');
    textContainer.textContent = text; //تعيين النص الذي تم تمريره إلى الوظيفة (text) كمحتوى نصي للعنصر textContainer
}
  




  