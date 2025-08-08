$(document).ready(function(){
    //This is personal data U can change all of data in here!!
    const personal_data = {
        name:'Arne',                                                //personal name
        age:'25',                                                   //personal age
        country:'Japan',                                            //personal country
        birth:'2000-09-22',                                         //birthday
        lan:['Japanese', 'English', 'Ukrainian', 'Chinese'],        //language
        aboutme:`I am 25 years old and graduated with a degree in Mechanical Engineering, specializing in Automatic-Computer Control. However, I realized I was not interested in computer numerical control, so I started learning C++, WEB when I was 17.
                Of course I completed C# , MFC, ASP.NET course I prefer web development.
                Even though I know that might be considered a bit late, I discovered a real passion for programming—it gave me a sense of purpose and brought life into my daily routine.
                My English skills have always been a struggle, and my marks in class were among the lowest. But I never gave up. I was lucky to learn programming from a teacher who was a true full-stack developer—he had mastered every part of the stack. Sadly, he passed away in 2021 due to COVID-19, which was a huge loss for me. Still, over time, I have continued to improve my programming skills and grow more confident in my abilities.
                I am an outgoing person, and I enjoy making people laugh—I am a bit of a joker. However, I sometimes get angry without understanding why, and if you can help me understand that, I would truly appreciate it. I deeply value trust and passion in people. As for hobbies, I love playing football, swimming, table tennis, and running. I also enjoy playing the guitar in my free time.`,
         
        projects:['arn-womanshop.vercel.app', '']
    }

    // Landing page typing  effect data
    const typed = new Typed('.auto-type', {
        strings: [ 'E-commerce', 'Blockchain','Web Development','Deep Learning', 'Trading', 'Scraping automation'],
        typeSpeed: 100,
        backSpeed: 120,
        loop: true
    });


    //this is appending conent section!
    $(".logo-title").text(personal_data.name);
    $(".about-content").text(personal_data.aboutme);


    $(document).on("mousemove", function (e) {
    // Create multiple stars (e.g., 5)
        for (let i = 0; i < 10; i++) {
        let dx = (Math.random() - 0.5) * 100 + "px";
        let dy = (Math.random() - 0.5) * 100 + "px";

        let $star = $("<div class='star'></div>").css({
            left: e.pageX + "px",
            top: e.pageY + "px",
            "--dx": dx,
            "--dy": dy
        });

        $("body").append($star);

        // Remove star after 1 second
        setTimeout(() => $star.remove(), 1000);
        }
    });


})