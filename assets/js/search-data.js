// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Here are the technical projects I&#39;ve done to date.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-experience",
          title: "Experience",
          description: "A timeline of my work, research and education.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-joined-instalily-ai-as-a-founding-engineer-of-the-london-office-building-agentic-ai-systems-for-clients",
          title: 'Joined InstaLILY AI as a founding engineer of the London office, building agentic...',
          description: "",
          section: "News",},{id: "news-hosted-mochi-amp-code-instalily-london-39-s-first-women-in-ai-event",
          title: 'Hosted Mochi &amp;amp; Code: InstaLILY London&amp;#39;s first Women in AI event',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-11-women-in-ai.html";
            },},{id: "projects-robot-advisor-roles-in-human-robot-teams",
          title: 'Robot advisor roles in human-robot teams',
          description: "Research study at Imperial&#39;s PAIR Lab on how a robot advisor&#39;s role affects people&#39;s reliance on its advice.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_project.html";
            },},{id: "projects-mnist-digit-classifier",
          title: 'MNIST digit classifier',
          description: "End-to-end project to build, containerize, and deploy a digit recognition application.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-robotics-manipulator",
          title: 'Robotics manipulator',
          description: "Designing a 4 DoF manipulator and deriving its kinematics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{id: "projects-fetal-movement-monitor",
          title: 'Fetal movement monitor',
          description: "Master&#39;s Project on a multi-modal sensor device to recognise fetal movements using machine learning.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project.html";
            },},{id: "projects-autonomous-mine-navigating-robot",
          title: 'Autonomous mine navigating robot',
          description: "Programming a robot to navigate a maze using the PIC18F microcontroller.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project.html";
            },},{id: "projects-energy-saving-automatic-streetlights",
          title: 'Energy saving automatic streetlights',
          description: "Implementing a working microprocessor based system to simulate automated streetlights.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project.html";
            },},{id: "projects-menstrual-product-testing-rig",
          title: 'Menstrual product testing rig',
          description: "Design, make and test project to develop a rig to test menstrual products in a representative and replicable manner.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project.html";
            },},{id: "projects-robotic-vision",
          title: 'Robotic vision',
          description: "Extracting path features from a spatial map and navigate a mobile car.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project.html";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project.html";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project.html";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
