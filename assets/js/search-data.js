// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/feng-guo-academic/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Browse Feng Guo’s papers, preprints and talks on lithium-ion battery modelling, state estimation and safety, with DOI, arXiv and SSRN links.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/feng-guo-academic/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Academic CV of Feng Guo, FWO Senior Postdoctoral Fellow at VITO and Hasselt University and Visiting Researcher at the University of Warwick.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/feng-guo-academic/cv/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "Explore Feng Guo’s open battery research tools: CPG-SPMT, the Electrochemical Battery Model Atlas, E-BatP parameters and the RoboBATT robot telemetry dataset.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/feng-guo-academic/repositories/";
          },
        },{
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
