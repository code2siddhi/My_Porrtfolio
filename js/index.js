$(window).on('load',function(){
  gsap.to('#loader',1,{y:"-100%"});
  gsap.to('#loader',1,{opacity:0});
  gsap.to('#loader',0,{display:"none",delay:1});
  gsap.to('#header',0,{display:"block",delay:1})
  gsap.to('#navigation-content',0,{display:"none"});
  gsap.to('#navigation-content',0,{display:"flex",delay:1});
})
$(function(){
  $('.color-panel').on("click",function(e) {
    e.preventDefault();
    $('.color-changer').toggleClass('color-changer-active');
});
$('.colors a').on("click",function(e) {
  e.preventDefault();
  var attr = $(this).attr("title");
  console.log(attr);
  $('head').append('<link rel="stylesheet" href="css/'+attr+'.css">');
});
});
$(function(){
     $('.menubar').on('click',function(){
         gsap.to('#navigation-content',.6,{y:0});
     })
     $('.navigation-close').on('click',function(){
        gsap.to('#navigation-content',.6,{y:"-100%"});
    });
   }); 

// 1. Terminal Typing Tagline effect
$(function(){
    const words = ["Full-Stack Web Developer.", "React & Next.js Expert.", "AI Integration Engineer.", "Software Developer."];
    let partIndex = 0, wordIndex = 0, isDeleting = false, txt = '';
    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            txt = currentWord.substring(0, txt.length - 1);
        } else {
            txt = currentWord.substring(0, txt.length + 1);
        }
        $('#typed-text').text(txt);
        let typeSpeed = 100;
        if (isDeleting) typeSpeed /= 2;
        if (!isDeleting && txt === currentWord) {
            typeSpeed = 1800; // Hold word
            isDeleting = true;
        } else if (isDeleting && txt === '') {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400; // Delay before next word
        }
        setTimeout(type, typeSpeed);
    }
    if ($('#typed-text').length) {
        setTimeout(type, 1000);
    }
});

// 2. Scroll Progress Bar
$(window).on('scroll', function() {
    const scrollTop = $(window).scrollTop();
    const docHeight = $(document).height() - $(window).height();
    if (docHeight > 0) {
        const scrollPercent = (scrollTop / docHeight) * 100;
        $('.scroll-progress-bar').css('width', scrollPercent + '%');
    } else {
        $('.scroll-progress-bar').css('width', '0%');
    }
});

// 3. Skills Category Filters
$(function() {
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        const filterValue = $(this).attr('data-filter');
        
        if (filterValue === 'all') {
            $('.skill-card').each(function() {
                gsap.to($(this), { scale: 1, opacity: 1, duration: 0.35, display: 'block', ease: 'power2.out' });
            });
        } else {
            $('.skill-card').each(function() {
                const cardCategory = $(this).attr('data-category');
                if (cardCategory === filterValue) {
                    gsap.to($(this), { scale: 1, opacity: 1, duration: 0.35, display: 'block', ease: 'power2.out' });
                } else {
                    gsap.to($(this), { scale: 0.8, opacity: 0, duration: 0.35, display: 'none', ease: 'power2.out' });
                }
            });
        }
    });
});

// 4. Project Case Study Details Modals
$(function() {
    const projectDetails = {
        iui: {
            title: "IUI Marketplace (Fertility OS)",
            image: "images/iui_marketplace.png",
            tech: ["Next.js", "React.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM"],
            description: "An advanced, enterprise-grade healthcare marketplace dashboard built to coordinate patients, doctors, fertility clinics, and administrators.<br><br><strong>Key Features:</strong><br>• Scalable RESTful API engine with JWT token-based credentials and role-based permissions.<br>• Secure calendar scheduling, appointments management, patient onboarding, and CRM features.<br>• Embedded chat assistants powered by OpenAI, Claude, and Gemini APIs.<br>• Seamless real-time analytics graphs and reporting screens.",
            link: "https://iuiclinic.com"
        },
        devtown: {
            title: "DevTown Learning Hub",
            image: "images/devtown_hub.png",
            tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Bcrypt"],
            description: "A complete MERN stack learning platform that models popular systems like Udemy or Coursera.<br><br><strong>Key Features:</strong><br>• Fully interactive course browser, interactive enrollment workflows, and visual student dashboard progress trackers.<br>• Secure auth flow with bcrypt hashing, password salts, and session management via JSON Web Tokens.<br>• Clean schema definitions and query optimizations using Mongoose.",
            link: "https://devtown-learing-hub.vercel.app/"
        },
        productivity: {
            title: "AI Productivity Dashboard",
            image: "images/portfolio-third.jpg",
            tech: ["React.js", "JavaScript", "Tailwind CSS", "GSAP"],
            description: "A responsive, modern task productivity dashboard centered on helping users stay focused.<br><br><strong>Key Features:</strong><br>• Smart schedule suggestions and auto-categorization of items.<br>• Beautiful chart widgets tracking daily check-ins and performance history.<br>• Interactive micro-animations using GSAP transitions.",
            link: "https://code2siddhi.github.io/AI-Productivity-Assistant-Dashboard/"
        },
        cdr: {
            title: "CDR Analytics Dashboard",
            image: "images/portfolio-first.jpg",
            tech: ["HTML5", "CSS3", "JavaScript", "React JS", "ChartJS"],
            description: "A business dashboard for telecom operators to analyze large Call Detail Records datasets.<br><br><strong>Key Features:</strong><br>• Live graphs showing peak traffic hours, call drop rates, and carrier efficiency indices.<br>• Advanced filter options based on region, country code, and call duration.<br>• Fully responsive UI optimized for desktop monitors and field tablets.",
            link: "https://cdr-analytics-dashboard.vercel.app/"
        },
        missile: {
            title: "Voice Control Missile Launcher",
            image: "images/portfolio-second.jpg",
            tech: ["Arduino", "C++", "HC-05 Bluetooth", "Speech API"],
            description: "An innovative hardware and software integration project utilizing microcontroller robotics.<br><br><strong>Key Features:</strong><br>• Custom built voice processing app that translates speech into direction commands (yaw, pitch, fire).<br>• Low latency wireless serial telemetry over Bluetooth.<br>• Arduino firmware utilizing servo motor mapping logic.",
            link: "https://docs.google.com/document/d/1S9sP0GOtpmNRsNxtlKEkG4N7Zuk30uu5PTqu48FWHhU/edit?tab=t.0#heading=h.j8lhxt9xuyep"
        },
        quiz: {
            title: "Quiz Game",
            image: "images/portfolio-fourth.jpg",
            tech: ["HTML5", "CSS3", "JavaScript", "React JS"],
            description: "A lightweight, gamified quiz web app featuring smooth transitions and scoreboard lists.<br><br><strong>Key Features:</strong><br>• Engaging timer countdowns, dynamic progress bars, and score calculations.<br>• Audio feedback cues for correct/incorrect answers.<br>• High-score leaderboards saved in browser LocalStorage.",
            link: "https://github.com/code2siddhi/Quiz-Challenge"
        }
    };

    // Open Modal
    $('.details-btn').on('click', function(e) {
        e.preventDefault();
        const projectId = $(this).attr('data-project');
        const data = projectDetails[projectId];
        if (data) {
            $('#modal-title').text(data.title);
            $('#modal-img').attr('src', data.image).attr('alt', data.title);
            $('#modal-description').html(data.description);
            $('#modal-project-link').attr('href', data.link);
            
            $('#modal-tech-list').empty();
            data.tech.forEach(techName => {
                $('#modal-tech-list').append(`<span>${techName}</span>`);
            });
            
            $('#project-modal').addClass('active');
            $('body').css('overflow', 'hidden');
        }
    });

    // Close Modal
    $('.close-modal-btn, .modal-overlay').on('click', function(e) {
        if (e.target === this || $(this).hasClass('close-modal-btn')) {
            $('#project-modal').removeClass('active');
            $('body').css('overflow', 'auto');
        }
    });
});
$(function(){

    $('#about-link').on('click',function(){
      gsap.to('#navigation-content',0,{display:"none",delay:.7});
      gsap.to('#navigation-content',0,{y:'-100%',delay:.7});
      gsap.to('#header',0,{display:"none"});
      gsap.to('#blog',0,{display:"none"});
      gsap.to('#portfolio',0,{display:"none"});
      gsap.to('#projects',0,{display:"none"});
      gsap.to('#experience',0,{display:"none"});
      gsap.to('#breaker',0,{display:"block"});
      gsap.to('#breaker-two',0,{display:"block",delay:.1});
      gsap.to('#contact',0,{display:"none"});
      gsap.to('#breaker',0,{display:"none",delay:2});
      gsap.to('#breaker-two',0,{display:"none",delay:2});
      gsap.to('#about',0,{display:"block",delay:.7});
      gsap.to('#navigation-content',0,{display:'flex',delay:2});
    })
    $('#contact-link').on('click',function(){
      gsap.to('#navigation-content',0,{display:"none",delay:.7});
      gsap.to('#navigation-content',0,{y:'-100%',delay:.7});
      gsap.to('#header',0,{display:"none"});
      gsap.to('#about',0,{display:"none"});
      gsap.to('#blog',0,{display:"none"});
      gsap.to('#portfolio',0,{display:"none"});
      gsap.to('#projects',0,{display:"none"});
      gsap.to('#experience',0,{display:"none"});
      gsap.to('#breaker',0,{display:"block"});
      gsap.to('#breaker-two',0,{display:"block",delay:.1});
      gsap.to('#breaker',0,{display:"none",delay:2});
      gsap.to('#breaker-two',0,{display:"none",delay:2});
      gsap.to('#contact',0,{display:"block",delay:.7});
      gsap.to('#navigation-content',0,{display:'flex',delay:2});
    })
    $('#portfolio-link, #projects-link').on('click',function(){
      gsap.to('#navigation-content',0,{display:"none",delay:.7});
      gsap.to('#navigation-content',0,{y:'-100%',delay:.7});
      gsap.to('#header',0,{display:"none"});
      gsap.to('#about',0,{display:"none"});
      gsap.to('#contact',0,{display:"none"});
      gsap.to('#blog',0,{display:"none"});
      gsap.to('#experience',0,{display:"none"});
      gsap.to('#breaker',0,{display:"block"});
      gsap.to('#breaker-two',0,{display:"block",delay:.1});
      gsap.to('#breaker',0,{display:"none",delay:2});
      gsap.to('#breaker-two',0,{display:"none",delay:2});
      if ($('#projects').length) {
        gsap.to('#projects',0,{display:"block",delay:.7});
      } else {
        gsap.to('#portfolio',0,{display:"block",delay:.7});
      }
      gsap.to('#navigation-content',0,{display:'flex',delay:2});
    })
    $('#experience-link').on('click',function(){
      gsap.to('#navigation-content',0,{display:"none",delay:.7});
      gsap.to('#navigation-content',0,{y:'-100%',delay:.7});
      gsap.to('#header',0,{display:"none"});
      gsap.to('#about',0,{display:"none"});
      gsap.to('#contact',0,{display:"none"});
      gsap.to('#blog',0,{display:"none"});
      gsap.to('#portfolio',0,{display:"none"});
      gsap.to('#projects',0,{display:"none"});
      gsap.to('#breaker',0,{display:"block"});
      gsap.to('#breaker-two',0,{display:"block",delay:.1});
      gsap.to('#breaker',0,{display:"none",delay:2});
      gsap.to('#breaker-two',0,{display:"none",delay:2});
      gsap.to('#experience',0,{display:"block",delay:.7});
      gsap.to('#navigation-content',0,{display:'flex',delay:2});
    })
    $('#blog-link').on('click',function(){
      gsap.to('#navigation-content',0,{display:"none",delay:.7});
      gsap.to('#navigation-content',0,{y:'-100%',delay:.7});
      gsap.to('#header',0,{display:"none"});
      gsap.to('#about',0,{display:"none"});
      gsap.to('#portfolio',0,{display:"none"});
      gsap.to('#projects',0,{display:"none"});
      gsap.to('#experience',0,{display:"none"});
      gsap.to('#contact',0,{display:"none"});
      gsap.to('#breaker',0,{display:"block"});
      gsap.to('#breaker-two',0,{display:"block",delay:.1});
      gsap.to('#breaker',0,{display:"none",delay:2});
      gsap.to('#breaker-two',0,{display:"none",delay:2});
      gsap.to('#blog',0,{display:"block",delay:.7});
      gsap.to('#navigation-content',0,{display:'flex',delay:2});
    })
    $('#home-link').on('click',function(){
      gsap.to('#navigation-content',0,{display:"none",delay:.7});
      gsap.to('#navigation-content',0,{y:'-100%',delay:.7});
      gsap.to('#about',0,{display:"none"});
      gsap.to('#portfolio',0,{display:"none"});
      gsap.to('#projects',0,{display:"none"});
      gsap.to('#experience',0,{display:"none"});
      gsap.to('#contact',0,{display:"none"});
      gsap.to('#blog',0,{display:"none"});
      gsap.to('#breaker',0,{display:"block"});
      gsap.to('#breaker-two',0,{display:"block",delay:.1});
      gsap.to('#breaker',0,{display:"none",delay:2});
      gsap.to('#breaker-two',0,{display:"none",delay:2});
      gsap.to('#header',0,{display:"block",delay:.7});
      gsap.to('#navigation-content',0,{display:'flex',delay:2});
    })

})
$(function(){
 var body =  document.querySelector('body');
 var $cursor = $('.cursor')
   function cursormover(e){
    
    gsap.to( $cursor, {
      x : e.clientX ,
      y : e.clientY,
      stagger:.002
     })
   }
   function cursorhover(e){
    gsap.to( $cursor,{
     scale:1.6,
     opacity:1,
     backgroundColor: 'rgba(199, 0, 57, 0.2)',
     borderColor: '#c70039',
     boxShadow: '0 0 15px rgba(199, 0, 57, 0.5)'
    })
  }
  function cursor(e){
    gsap.to( $cursor, {
     scale:1,
     opacity:.6,
     backgroundColor: 'rgba(255, 255, 255, 0.08)',
     borderColor: 'whitesmoke',
     boxShadow: '0 0 15px rgba(255, 255, 255, 0.15)'
    }) 
  }
  $(window).on('mousemove',cursormover);
  $('.menubar').hover(cursorhover,cursor);
  $('a').hover(cursorhover,cursor);
  $('button').hover(cursorhover,cursor);
  $('.navigation-close').hover(cursorhover,cursor);
  $('.portfolio').hover(cursorhover,cursor);
  $('.experience-card').hover(cursorhover,cursor);
  $('.skill-card').hover(cursorhover,cursor);
  $('.contact-form input, .contact-form textarea').hover(cursorhover,cursor);
})