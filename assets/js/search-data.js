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
  },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed journal articles and conference papers, in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Full CV available upon request — or reach out at rahul.biswas@ucsf.edu.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-successfully-defended-my-phd-dissertation-causal-functional-connectivity-from-neural-dynamics-at-the-university-of-washington",
          title: 'Successfully defended my PhD dissertation, “Causal Functional Connectivity from Neural Dynamics”, at the...',
          description: "",
          section: "News",},{id: "news-started-as-a-postdoctoral-scholar-in-the-department-of-neurology-at-ucsf-working-with-dr-reza-abbasi-asl",
          title: 'Started as a Postdoctoral Scholar in the Department of Neurology at UCSF, working...',
          description: "",
          section: "News",},{id: "news-visiting-seminars-at-the-national-university-of-singapore-and-indian-institute-of-science-bangalore",
          title: 'Visiting seminars at the National University of Singapore and Indian Institute of Science,...',
          description: "",
          section: "News",},{id: "news-new-preprint-cits-nonparametric-statistical-causal-modeling-for-high-resolution-neural-time-series",
          title: 'New preprint: CITS: Nonparametric Statistical Causal Modeling for High-Resolution Neural Time Series.',
          description: "",
          section: "News",},{id: "news-presented-at-the-organization-for-human-brain-mapping-annual-meeting-ohbm-2025-brisbane-australia",
          title: 'Presented at the Organization for Human Brain Mapping Annual Meeting (OHBM 2025), Brisbane,...',
          description: "",
          section: "News",},{id: "news-visiting-seminars-at-the-university-of-sydney-unsw-and-macquarie-university-australia",
          title: 'Visiting seminars at the University of Sydney, UNSW, and Macquarie University, Australia.',
          description: "",
          section: "News",},{id: "news-us-provisional-patent-application-filed-methods-and-systems-for-assessing-blood-pressure-measurement-technique-assigned-to-the-regents-of-the-university-of-california",
          title: 'US Provisional Patent Application filed: “Methods and Systems for Assessing Blood Pressure Measurement...',
          description: "",
          section: "News",},{id: "news-new-preprint-state-dependent-organization-of-microscale-functional-circuitry-in-visual-cortex",
          title: 'New preprint: State-Dependent Organization of Microscale Functional Circuitry in Visual Cortex.',
          description: "",
          section: "News",},{id: "news-presenting-at-ccn-2026-new-york-university-and-cncm-2026-uc-irvine-state-dependent-organization-of-microscale-functional-circuitry-in-visual-cortex-the-ccn-poster-was-additionally-selected-as-a-spotlight",
          title: 'Presenting at CCN 2026 (New York University) and CNCM 2026 (UC Irvine): State-Dependent...',
          description: "",
          section: "News",},{id: "news-invited-talk-at-georgia-tech-s-sybeco-journal-club-virtual-on-state-dependent-microscale-functional-circuitry-in-visual-cortex",
          title: 'Invited talk at Georgia Tech’s SyBeCo Journal Club (virtual) on state-dependent microscale functional...',
          description: "",
          section: "News",},{id: "news-new-preprint-coach-bp-computer-vision-based-assessment-and-correction-of-blood-pressure-measurement-technique",
          title: 'New preprint: Coach-BP: Computer Vision-Based Assessment and Correction of Blood Pressure Measurement Technique....',
          description: "",
          section: "News",},{id: "news-organizing-the-vss-2027-symposium-who-drives-whom-from-correlation-to-causation-in-visual-circuits-with-dr-reza-abbasi-asl-one-of-six-symposia-selected-for-the-meeting-seattle-may-2027",
          title: 'Organizing the VSS 2027 symposium Who Drives Whom? From Correlation to Causation in...',
          description: "",
          section: "News",},{id: "news-our-coach-bp-team-received-a-ucsf-rap-team-science-grant-for-redefining-hypertension-care-with-ai-powered-reliable-home-blood-pressure-measurement",
          title: 'Our Coach BP team received a UCSF RAP Team Science Grant for Redefining...',
          description: "",
          section: "News",},{id: "news-selected-for-the-2027-ucsf-dean-s-award-for-excellence-in-mentoring-as-one-of-three-postdoctoral-scholars-across-the-university",
          title: 'Selected for the 2027 UCSF Dean’s Award for Excellence in Mentoring, as one...',
          description: "",
          section: "News",},{id: "news-our-work-on-ai-assisted-skin-lesion-diagnosis-was-accepted-for-poster-presentation-at-the-society-for-melanoma-research-international-congress-boston-march-2027",
          title: 'Our work on AI-assisted skin lesion diagnosis was accepted for poster presentation at...',
          description: "",
          section: "News",},{id: "projects-ai-assisted-home-cardiovascular-diagnostics",
          title: 'AI-Assisted Home Cardiovascular Diagnostics',
          description: "Machine learning algorithms for home-based blood pressure assessment from wearable sensors",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cardiovascular-diagnostics/";
            },},{id: "projects-causal-inference-in-neural-time-series",
          title: 'Causal Inference in Neural Time Series',
          description: "Nonparametric statistical frameworks for discovering causal structure in high-resolution neural recordings",
          section: "Projects",handler: () => {
              window.location.href = "/projects/causal-neural/";
            },},{id: "projects-network-dynamics-of-chronic-pain",
          title: 'Network Dynamics of Chronic Pain',
          description: "Uncovering directed brain network signatures of chronic pain from human EEG and ECoG recordings",
          section: "Projects",handler: () => {
              window.location.href = "/projects/chronic-pain/";
            },},{id: "projects-ai-assisted-skin-cancer-screening-and-diagnostics",
          title: 'AI-Assisted Skin Cancer Screening and Diagnostics',
          description: "AI and machine learning methods for earlier and more accurate diagnosis of skin cancers and disorders from smartphone images",
          section: "Projects",handler: () => {
              window.location.href = "/projects/skin-lesion-diagnostics/";
            },},{id: "projects-visual-cortex-circuitry-and-arousal",
          title: 'Visual Cortex Circuitry and Arousal',
          description: "Characterizing state-dependent organization of microscale functional circuitry in visual cortex using calcium imaging and Neuropixels",
          section: "Projects",handler: () => {
              window.location.href = "/projects/visual-cortex/";
            },},{id: "projects-reconstructing-visual-experience-from-brain-activity",
          title: 'Reconstructing Visual Experience from Brain Activity',
          description: "AI-based decoding of visual experience from fMRI using biologically-constrained generative video models",
          section: "Projects",handler: () => {
              window.location.href = "/projects/visual-reconstruction/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=1AFbXsUAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/biswasr", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/rbiswas11", "_blank");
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
