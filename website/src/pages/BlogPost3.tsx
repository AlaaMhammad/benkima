import { useNavigate } from 'react-router';
import { Smartphone, ArrowRight, Calendar, Clock, User, ExternalLink, Share2, Facebook, Twitter, Linkedin, TrendingUp, Target, Rocket } from 'lucide-react';

export function BlogPost3() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#6d898c] to-[#5a7275] rounded-2xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#6d898c] to-[#5a7275]">BENKIMA</h1>
                <p className="text-xs text-gray-600">تصليح هاتفك في منزلك</p>
              </div>
            </button>
            <button 
              onClick={() => navigate('/blog')}
              className="flex items-center gap-2 text-gray-700 hover:text-[#6d898c] font-medium transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              العودة للمدونة
            </button>
          </div>
        </div>
      </nav>

      {/* Article Hero */}
      <article className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#6d898c]" />
                <span>25 يناير 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#6d898c]" />
                <span>15 دقيقة قراءة</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#6d898c]" />
                <span>فريق Hoska Dev</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              التحول الرقمي: كيف تنقل مشروعك إلى العصر الحديث
            </h1>
          </div>

          {/* Featured Image */}
          <div className="relative h-96 rounded-3xl overflow-hidden mb-12">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
              alt="Digital Transformation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-3 mb-12 pb-8 border-b border-gray-200">
            <span className="text-gray-600 font-bold">شارك المقال:</span>
            <button className="w-10 h-10 bg-[#6d898c]/10 rounded-lg flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
              <Facebook className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-[#6d898c]/10 rounded-lg flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-[#6d898c]/10 rounded-lg flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
              <Linkedin className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 bg-[#6d898c]/10 rounded-lg flex items-center justify-center hover:bg-[#6d898c] hover:text-white transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              التحول الرقمي لم يعد خياراً اختيارياً للشركات والمؤسسات، بل أصبح ضرورة حتمية للبقاء والمنافسة في السوق الحديث. في هذا المقال الشامل، نستعرض كيف ساعدت <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold inline-flex items-center gap-1">Hoska Dev <ExternalLink className="w-4 h-4 inline" /></a> مئات الشركات في رحلة التحول الرقمي، وكيف يمكنك أنت أيضاً الاستفادة من التكنولوجيا لتنمية أعمالك.
            </p>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">ما هو التحول الرقمي؟</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              التحول الرقمي هو عملية دمج التكنولوجيا الرقمية في جميع جوانب العمل، مما يؤدي إلى تغييرات جوهرية في كيفية العمل وتقديم القيمة للعملاء. إنه ليس مجرد شراء أجهزة حاسوب أو إنشاء موقع إلكتروني، بل هو إعادة تصور كاملة لنموذج العمل باستخدام التقنيات الحديثة.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold">Hoska Dev</a>، نفهم التحول الرقمي كرحلة استراتيجية تتطلب رؤية واضحة، تخطيطاً دقيقاً، وتنفيذاً احترافياً. لقد رافقنا عشرات الشركات في هذه الرحلة، من الشركات الناشئة الصغيرة إلى المؤسسات الكبرى.
            </p>

            <div className="bg-gradient-to-r from-[#6d898c]/10 to-[#6d898c]/5 border-r-4 border-[#6d898c] p-6 rounded-2xl my-8">
              <p className="text-gray-800 font-medium flex items-start gap-3">
                <TrendingUp className="w-6 h-6 text-[#6d898c] flex-shrink-0 mt-1" />
                <span><strong>إحصائية مهمة:</strong> 70% من مبادرات التحول الرقمي تفشل بسبب غياب الاستراتيجية الواضحة والشريك التقني المناسب. اختيار شريك موثوق مثل Hoska Dev يزيد فرص النجاح بشكل كبير.</span>
              </p>
            </div>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">لماذا التحول الرقمي ضروري الآن؟</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              العالم يتغير بسرعة هائلة. العملاء أصبحوا أكثر تطلباً، المنافسة أصبحت عالمية، والتقنيات تتطور يومياً. الشركات التي لا تتبنى التحول الرقمي تخاطر بـ:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>فقدان حصتها في السوق أمام المنافسين الأكثر تقدماً تقنياً</li>
              <li>عدم القدرة على تلبية توقعات العملاء الحديثة</li>
              <li>كفاءة تشغيلية منخفضة وتكاليف عالية</li>
              <li>صعوبة اتخاذ القرارات بناءً على البيانات</li>
              <li>محدودية القدرة على التوسع والنمو</li>
            </ul>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">المراحل الأساسية للتحول الرقمي</h2>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">المرحلة 1: التقييم والتخطيط</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              قبل البدء في أي مشروع تحول رقمي، من الضروري فهم الوضع الحالي وتحديد الأهداف المستقبلية. في Hoska Dev، نبدأ كل مشروع بجلسات استشارية شاملة لـ:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>تحليل العمليات الحالية وتحديد نقاط الضعف</li>
              <li>فهم الأهداف التجارية والتحديات</li>
              <li>تقييم النضج الرقمي للمؤسسة</li>
              <li>تحديد الفرص والأولويات</li>
              <li>وضع خارطة طريق واضحة للتحول</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">المرحلة 2: اختيار التقنيات المناسبة</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              ليست كل التقنيات مناسبة لكل الأعمال. الخطأ الشائع هو محاولة تطبيق كل التقنيات الحديثة دون تمييز. نحن في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold">Hoska Dev</a> نساعدك في اختيار التقنيات التي تناسب احتياجاتك الفعلية:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li><strong>الحوسبة السحابية:</strong> مرونة وقابلية توسع عالية</li>
              <li><strong>الذكاء الاصطناعي:</strong> أتمتة القرارات والعمليات</li>
              <li><strong>إنترنت الأشياء:</strong> جمع البيانات والمراقبة الذكية</li>
              <li><strong>تحليلات البيانات الضخمة:</strong> رؤى عميقة لاتخاذ قرارات أفضل</li>
              <li><strong>تطبيقات الموبايل:</strong> الوصول للعملاء في أي مكان</li>
            </ul>

            <div className="bg-gradient-to-br from-[#6d898c] to-[#5a7275] text-white p-8 rounded-3xl my-12">
              <div className="flex items-center gap-3 mb-4">
                <Rocket className="w-8 h-8" />
                <h3 className="text-2xl font-bold">ابدأ رحلة التحول الرقمي مع Hoska Dev</h3>
              </div>
              <p className="mb-6 opacity-90">
                لدينا خبرة واسعة في مساعدة الشركات على التحول الرقمي بنجاح. من الاستشارة الأولية إلى التنفيذ والدعم المستمر، نحن معك في كل خطوة. دعنا نحول تحديات عملك إلى فرص للنمو والابتكار.
              </p>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#6d898c] px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all"
              >
                احجز استشارة مجانية
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">المرحلة 3: التنفيذ التدريجي</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              محاولة تغيير كل شيء دفعة واحدة وصفة للفشل. نحن نؤمن بالتنفيذ التدريجي والتحسين المستمر:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li><strong>ابدأ صغيراً:</strong> اختر مشروعاً تجريبياً ذا تأثير عالي</li>
              <li><strong>تعلم واضبط:</strong> استفد من النتائج لتحسين النهج</li>
              <li><strong>توسع تدريجياً:</strong> انتقل إلى مناطق أخرى بناءً على النجاح</li>
              <li><strong>احتفل بالانتصارات:</strong> الاعتراف بالنجاحات يحفز الفريق</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">المرحلة 4: التدريب وإدارة التغيير</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              التكنولوجيا بدون تبني من الفريق هي استثمار ضائع. أهم جزء من التحول الرقمي هو العنصر البشري:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>برامج تدريب شاملة لجميع المستويات</li>
              <li>إشراك الموظفين في عملية التخطيط</li>
              <li>معالجة المخاوف والمقاومة بشفافية</li>
              <li>توفير الدعم المستمر خلال الانتقال</li>
              <li>خلق ثقافة تقبل التغيير والابتكار</li>
            </ul>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">قصص نجاح التحول الرقمي</h2>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">حالة دراسية: تطبيق BENKIMA</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              تطبيق BENKIMA الذي طورته <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold">Hoska Dev</a> هو مثال مثالي على التحول الرقمي الناجح في قطاع الخدمات. قبل BENKIMA، كانت عملية تصليح الهواتف تتطلب:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>التنقل الفيزيائي إلى المحل</li>
              <li>الانتظار لساعات طويلة</li>
              <li>عدم وضوح الأسعار والخدمات</li>
              <li>صعوبة تتبع حالة التصليح</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              مع إطلاق BENKIMA، تحولت العملية بالكامل:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>حجز الخدمة من المنزل في دقائق</li>
              <li>الفني يأتي إليك في أقل من ساعة</li>
              <li>شفافية كاملة في الأسعار</li>
              <li>تتبع لحظي لحالة الطلب</li>
              <li>دفع إلكتروني آمن</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              النتيجة؟ رضا العملاء ارتفع إلى 4.9/5، وحجم الطلبات تضاعف 300% في الشهور الستة الأولى.
            </p>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">التحديات الشائعة في التحول الرقمي</h2>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. مقاومة التغيير</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              الموظفون قد يخشون أن التكنولوجيا ستحل محلهم. الحل هو التواصل الواضح حول كيف ستساعد التكنولوجيا في تحسين عملهم وليس استبدالهم. في Hoska Dev، نوفر برامج توعية وتدريب تساعد الفرق على فهم الفوائد وتقبل التغيير.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. الميزانية والتكاليف</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              التحول الرقمي يتطلب استثماراً، لكن ��لعائد على الاستثمار (ROI) عادة ما يكون مرتفعاً جداً. نساعدك في:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>تحديد أولويات الاستثمار</li>
              <li>البحث عن حلول فعالة من حيث التكلفة</li>
              <li>قياس العائد على الاستثمار</li>
              <li>التخطيط للتمويل على مراحل</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. نقص المهارات التقنية</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              ليس عليك أن تكون خبيراً تقنياً لتنجح في التحول الرقمي. هذا هو دور شركات مثل <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold">Hoska Dev</a>. نحن نوفر الخبرة التقنية والاستراتيجية، بينما تركز أنت على عملك الأساسي.
            </p>

            <div className="bg-gradient-to-r from-[#6d898c]/10 to-[#6d898c]/5 border-r-4 border-[#6d898c] p-6 rounded-2xl my-8">
              <p className="text-gray-800 font-medium flex items-start gap-3">
                <Target className="w-6 h-6 text-[#6d898c] flex-shrink-0 mt-1" />
                <span><strong>نصيحة استراتيجية:</strong> التحول الرقمي ليس مشروعاً له بداية ونهاية، بل رحلة مستمرة من التطور والتحسين. الشركات الناجحة هي التي تتبنى عقلية النمو المستمر.</span>
              </p>
            </div>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">دور الشريك التقني في التحول الرقمي</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              اختيار الشريك التقني المناسب يمكن أن يحدد نجاح أو فشل رحلة التحول الرقمي. الشريك المثالي يجب أن:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li>يفهم صناعتك وتحدياتك الخاصة</li>
              <li>يمتلك خبرة مثبتة في مشاريع مشابهة</li>
              <li>يقدم حلولاً مخصصة وليس قوالب جاهزة</li>
              <li>يوفر دعماً مستمراً بعد التنفيذ</li>
              <li>يكون شريكاً استراتيجياً وليس مجرد مقاول</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold inline-flex items-center gap-1">Hoska Dev <ExternalLink className="w-4 h-4 inline" /></a>، نفخر بكوننا شريك تحول رقمي موثوق لعشرات الشركات. نحن لا نقدم فقط الحلول التقنية، بل نكون معك في كل خطوة من رحلة التحول، من الاستراتيجية إلى التنفيذ والدعم المستمر.
            </p>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">المستقبل: ما بعد التحول الرقمي الأولي</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              بمجرد إكمال التحول الرقمي الأولي، الرحلة لا تنتهي. الشركات الناجحة تستمر في:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li><strong>الابتكار المستمر:</strong> استكشاف تقنيات جديدة وفرص تحسين</li>
              <li><strong>تحليل البيانات:</strong> استخدام الرؤى المستخلصة لاتخاذ قرارات أفضل</li>
              <li><strong>تحسين العمليات:</strong> الأتمتة والتحسين المستمر للكفاءة</li>
              <li><strong>التوسع التدريجي:</strong> إضافة قدرات ومنصات جديدة</li>
              <li><strong>مواكبة الاتجاهات:</strong> البقاء على اطلاع بأحدث التطورات التقنية</li>
            </ul>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">كيف تبدأ رحلة التحول الرقمي؟</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              إذا كنت مستعداً لنقل عملك إلى المستوى التالي، إليك الخطوات الأولى:
            </p>
            <ol className="list-decimal list-inside text-gray-700 space-y-2 mb-6 mr-4">
              <li className="mb-2"><strong>حدد أهدافك:</strong> ما الذي تريد تحقيقه من التحول الرقمي؟</li>
              <li className="mb-2"><strong>قيّم وضعك الحالي:</strong> أين أنت الآن من حيث النضج الرقمي؟</li>
              <li className="mb-2"><strong>ابحث عن شريك موثوق:</strong> شركة مثل Hoska Dev يمكنها مساعدتك</li>
              <li className="mb-2"><strong>ضع خطة واضحة:</strong> خارطة طريق مع أهداف قابلة للقياس</li>
              <li className="mb-2"><strong>ابدأ صغيراً:</strong> مشروع تجريبي يثبت الجدوى</li>
              <li className="mb-2"><strong>توسع تدريجياً:</strong> بناءً على النجاحات الأولية</li>
              <li className="mb-2"><strong>استمر في التحسين:</strong> التحول الرقمي رحلة مستمرة</li>
            </ol>

            <h2 className="text-3xl font-black text-gray-900 mt-12 mb-6">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              التحول الرقمي ليس رفاهية، بل ضرورة للبقاء والنمو في عالم اليوم. مع الشريك المناسب، الاستراتيجية الواضحة، والتنفيذ المدروس، يمكن لأي شركة - مهما كان حجمها - تحقيق تحول رقمي ناجح يحسن الكفاءة، يزيد الإيرادات، ويعزز رضا العملاء.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold inline-flex items-center gap-1">Hoska Dev <ExternalLink className="w-4 h-4 inline" /></a> مستعدة لمساعدتك في كل خطوة من رحلة التحول الرقمي. من الاستشارة الأولية إلى التطوير والدعم طويل الأمد، نحن هنا لنضمن نجاحك. تواصل معنا اليوم ودعنا نبدأ معاً في بناء مستقبل رقمي مشرق لعملك.
            </p>

            <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 p-8 rounded-3xl my-12">
              <h3 className="text-2xl font-bold text-green-900 mb-4">هل أنت مستعد للتحول؟</h3>
              <p className="text-green-800 mb-6">
                احجز استشارة مجانية مع خبراء <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline font-bold">Hoska Dev</a> لمناقشة احتياجاتك وكيف يمكننا مساعدتك في تحقيق أهدافك الرقمية.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#6d898c] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#5a7275] transition-all"
                >
                  تواصل معنا الآن
                  <ExternalLink className="w-5 h-5" />
                </a>
                <button 
                  onClick={() => navigate('/')}
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#6d898c] border-2 border-[#6d898c] px-6 py-3 rounded-xl font-bold hover:bg-[#6d898c]/5 transition-all"
                >
                  جرّب تطبيق BENKIMA
                  <Smartphone className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                <strong>عن الكاتب:</strong> هذا المقال من إعداد فريق الاستشارات في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline">Hoska Dev</a>، شركة رائدة في التحول الرقمي وتطوير الحلول التقنية المبتكرة. تابعونا على وسائل التواصل الاجتماعي للمزيد من المحتوى القيّم، أو زوروا <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#6d898c] hover:underline">موقعنا الإلكتروني</a> لمعرفة كيف يمكننا مساعدتك.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-gray-900 mb-8">مقالات ذات صلة</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div 
              onClick={() => navigate('/blog/1')}
              className="bg-white p-6 rounded-2xl border-2 border-gray-100 hover:border-[#6d898c] hover:shadow-lg transition-all cursor-pointer"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-[#6d898c] transition-colors">
                كيف تختار شريك التطوير المناسب لمشروعك التقني
              </h3>
              <p className="text-gray-600 text-sm">دليل شامل لاختيار أفضل شركة تطوير...</p>
            </div>
            <div 
              onClick={() => navigate('/blog/2')}
              className="bg-white p-6 rounded-2xl border-2 border-gray-100 hover:border-[#6d898c] hover:shadow-lg transition-all cursor-pointer"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-[#6d898c] transition-colors">
                أفضل الممارسات في تطوير تطبيقات الهاتف المحمول الحديثة
              </h3>
              <p className="text-gray-600 text-sm">تعرف على أحدث التقنيات والأ��وات...</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
