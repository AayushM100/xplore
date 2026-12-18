import type { TermEntry } from "../types/term";

export const TERMS: TermEntry[] = [
  {
    slug: "api",
    term: "API",
    fullForm: "Application Programming Interface",
    category: "Core CS",
    eli5: "A way for two computer programs to talk to each other, like a waiter taking your order to the kitchen.",
    technicalDefinition: "A set of protocols, routines, and tools for building software applications that specifies how software components should interact.",
    realWorldAnalogy: "Like a restaurant menu: you don't need to know how the kitchen works, you just order from the menu and the waiter (the API) handles the rest.",
    relatedSlugs: ["http", "json", "rest"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/API", type: "Docs", description: "Clear definition of what an API is." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/API", type: "Reference", description: "Detailed history and technical overview." }
    ]
  },
  {
    slug: "http",
    term: "HTTP",
    fullForm: "Hypertext Transfer Protocol",
    category: "Networking",
    eli5: "The set of rules that web browsers and servers use to talk to each other to load websites.",
    technicalDefinition: "An application-layer protocol for transmitting hypermedia documents, such as HTML.",
    realWorldAnalogy: "Like the language spoken between a customer and a cashier; it ensures both parties understand the transaction.",
    relatedSlugs: ["api", "dns", "cors"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", type: "Docs", description: "Comprehensive guide to HTTP." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Hypertext_Transfer_Protocol", type: "Reference", description: "Background on the protocol." }
    ]
  },
  {
    slug: "json",
    term: "JSON",
    fullForm: "JavaScript Object Notation",
    category: "Core CS",
    eli5: "A simple format for organizing and sending data between computers, easy for both humans and machines to read.",
    technicalDefinition: "A lightweight data-interchange format that is easy for humans to read and write and easy for machines to parse and generate.",
    realWorldAnalogy: "Like a standardized shipping container for digital information.",
    relatedSlugs: ["api", "http"],
    officialSites: [
      { name: "JSON.org", url: "https://www.json.org/", type: "Docs", description: "The official website describing the format." },
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON", type: "Guide", description: "Beginner-friendly guide on using JSON." }
    ]
  },
  {
    slug: "cors",
    term: "CORS",
    fullForm: "Cross-Origin Resource Sharing",
    category: "Frontend",
    eli5: "A security feature that tells a browser whether a website is allowed to request resources from another website.",
    technicalDefinition: "A browser-based mechanism that allows restricted resources on a web page to be requested from another domain outside the domain from which the first resource was served.",
    realWorldAnalogy: "Like a bouncer at a club checking if your ID gives you permission to enter the VIP section.",
    relatedSlugs: ["http", "api"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS", type: "Docs", description: "Essential guide to understanding CORS." },
      { name: "Stack Overflow", url: "https://stackoverflow.com/questions/tagged/cors", type: "Q&A", description: "Community-driven troubleshooting for CORS issues." }
    ]
  },
  {
    slug: "dns",
    term: "DNS",
    fullForm: "Domain Name System",
    category: "Networking",
    eli5: "The internet's phonebook: it translates human-readable domain names (like xplore.com) into machine-readable IP addresses.",
    technicalDefinition: "A hierarchical and decentralized naming system for computers, services, or other resources connected to the Internet or a private network.",
    realWorldAnalogy: "Like a contacts list on your phone; you type in a name, and it gives you the phone number.",
    relatedSlugs: ["http"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/dns/what-is-dns/", type: "Guide", description: "Easy-to-follow explanation of how DNS works." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Domain_Name_System", type: "Reference", description: "Comprehensive reference." }
    ]
  },
  {
    slug: "ram",
    term: "RAM",
    fullForm: "Random Access Memory",
    category: "Core CS",
    eli5: "A computer's short-term memory, used to store data currently being processed.",
    technicalDefinition: "A form of computer memory that can be read and changed in any order, typically used to store working data and machine code currently in use.",
    realWorldAnalogy: "Like the desk surface you're working on—it holds the papers you're using right now, while storage is the filing cabinet where things go when you're done.",
    relatedSlugs: ["cpu", "gpu"],
    officialSites: [
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Random-access_memory", type: "Reference", description: "General overview of RAM." },
      { name: "TechTarget", url: "https://www.techtarget.com/searchstorage/definition/RAM", type: "Guide", description: "Storage vs memory explained." }
    ]
  },
  {
    slug: "cpu",
    term: "CPU",
    fullForm: "Central Processing Unit",
    category: "Core CS",
    eli5: "The computer's brain, which performs all the instructions given to the computer.",
    technicalDefinition: "The primary component of a computer that acts as its 'brain', performing most of the processing inside the computer.",
    realWorldAnalogy: "The head chef in a restaurant, coordinating and executing every task to get orders out.",
    relatedSlugs: ["ram", "gpu"],
    officialSites: [
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Central_processing_unit", type: "Reference", description: "Detailed overview." },
      { name: "Intel", url: "https://www.intel.com/content/www/us/en/gaming/resources/how-does-a-cpu-work.html", type: "Guide", description: "How a CPU actually works." }
    ]
  },
  {
    slug: "gpu",
    term: "GPU",
    fullForm: "Graphics Processing Unit",
    category: "AI & Data",
    eli5: "A specialized processor that is really good at doing many calculations at once, originally for graphics, now essential for AI.",
    technicalDefinition: "A specialized electronic circuit designed to manipulate and alter memory to accelerate the creation of images in a frame buffer intended for output to a display device.",
    realWorldAnalogy: "Like having a hundred fast chefs who are specialized in just chopping vegetables, rather than one master chef who can do anything.",
    relatedSlugs: ["cpu", "llm"],
    officialSites: [
      { name: "NVIDIA", url: "https://www.nvidia.com/en-us/glossary/data-center/gpu/", type: "Docs", description: "NVIDIA's technical breakdown." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Graphics_processing_unit", type: "Reference", description: "Comprehensive reference." }
    ]
  },
  {
    slug: "llm",
    term: "LLM",
    fullForm: "Large Language Model",
    category: "AI & Data",
    eli5: "A type of AI trained on massive amounts of text that can understand and generate human-like language.",
    technicalDefinition: "A type of artificial intelligence model based on a neural network with many parameters, trained on large quantities of text.",
    realWorldAnalogy: "Like a super-fast librarian who has read every book in existence and can answer almost any question.",
    relatedSlugs: ["rag", "gpu", "mcp"],
    officialSites: [
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Large_language_model", type: "Reference", description: "Deep dive into LLMs." },
      { name: "Google", url: "https://cloud.google.com/discover/what-are-large-language-models", type: "Guide", description: "Introduction to LLMs." }
    ]
  },
  {
    slug: "rag",
    term: "RAG",
    fullForm: "Retrieval-Augmented Generation",
    category: "AI & Data",
    eli5: "A technique that helps AI models find and use up-to-date information from external documents rather than just relying on their memory.",
    technicalDefinition: "The process of optimizing the output of a large language model, so it references an authoritative knowledge base outside of its training data before generating a response.",
    realWorldAnalogy: "Answering an exam question not from memory, but by being allowed to use an open textbook.",
    relatedSlugs: ["llm", "api"],
    officialSites: [
      { name: "IBM", url: "https://www.ibm.com/topics/retrieval-augmented-generation", type: "Guide", description: "Explanation of RAG." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation", type: "Reference", description: "Technical overview." }
    ]
  },
  {
    slug: "docker",
    term: "Docker",
    fullForm: "Docker",
    category: "DevOps",
    eli5: "A tool that packages software into 'containers' so it runs the same way on any computer.",
    technicalDefinition: "A platform for developers and sysadmins to build, run, and share applications with containers.",
    realWorldAnalogy: "Like a shipping container: it doesn't matter what's inside (or what ship it's on), as long as it's in the container, it's safe and portable.",
    relatedSlugs: ["cli", "git"],
    officialSites: [
      { name: "Docker", url: "https://www.docker.com/", type: "Docs", description: "Official documentation." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Docker_(software)", type: "Reference", description: "Background." }
    ]
  },
  {
    slug: "git",
    term: "Git",
    fullForm: "Git",
    category: "DevOps",
    eli5: "A tool that keeps track of all the changes you make to your code so you can easily revert to older versions or work together.",
    technicalDefinition: "A distributed version control system that tracks changes in any set of computer files.",
    realWorldAnalogy: "Like a time machine for your code projects.",
    relatedSlugs: ["docker", "cli"],
    officialSites: [
      { name: "Git", url: "https://git-scm.com/", type: "Docs", description: "Official docs." },
      { name: "GitHub", url: "https://docs.github.com/en/get-started/getting-started-with-git", type: "Guide", description: "Getting started with Git." }
    ]
  },
  {
    slug: "cli",
    term: "CLI",
    fullForm: "Command Line Interface",
    category: "Core CS",
    eli5: "A way to interact with a computer by typing text commands instead of clicking icons.",
    technicalDefinition: "A user interface that processes commands to a computer program in the form of lines of text.",
    realWorldAnalogy: "Like talking to a computer through a direct chat interface instead of using a graphic-heavy control panel.",
    relatedSlugs: ["git", "docker"],
    officialSites: [
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Command-line_interface", type: "Reference", description: "Overview of CLIs." },
      { name: "FreeCodeCamp", url: "https://www.freecodecamp.org/news/command-line-for-beginners/", type: "Guide", description: "Introduction to using the CLI." }
    ]
  },
  {
    slug: "sql",
    term: "SQL",
    fullForm: "Structured Query Language",
    category: "Backend",
    eli5: "A language used to talk to databases, allowing you to create, read, update, and delete data.",
    technicalDefinition: "A domain-specific language used in programming and designed for managing data held in a relational database management system.",
    realWorldAnalogy: "Like a library catalog system where you can look up specific books by title, author, or genre.",
    relatedSlugs: ["json", "api"],
    officialSites: [
      { name: "W3Schools", url: "https://www.w3schools.com/sql/", type: "Docs", description: "Excellent SQL tutorial." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/SQL", type: "Reference", description: "SQL background." }
    ]
  },
  {
    slug: "html",
    term: "HTML",
    fullForm: "Hypertext Markup Language",
    category: "Frontend",
    eli5: "The structure of a webpage, defining where headers, paragraphs, and images go.",
    technicalDefinition: "The standard markup language for documents designed to be displayed in a web browser.",
    realWorldAnalogy: "The skeleton and structure of a house.",
    relatedSlugs: ["css", "dom"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", type: "Docs", description: "The definitive HTML resource." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/HTML", type: "Reference", description: "HTML background." }
    ]
  },
  {
    slug: "css",
    term: "CSS",
    fullForm: "Cascading Style Sheets",
    category: "Frontend",
    eli5: "The way you style a webpage, controlling colors, layout, fonts, and spacing.",
    technicalDefinition: "A style sheet language used for describing the presentation of a document written in a markup language.",
    realWorldAnalogy: "The paint, wallpaper, furniture, and landscaping of a house.",
    relatedSlugs: ["html", "dom"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS", type: "Docs", description: "Definitive CSS resource." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/CSS", type: "Reference", description: "CSS background." }
    ]
  },
  {
    slug: "dom",
    term: "DOM",
    fullForm: "Document Object Model",
    category: "Frontend",
    eli5: "How the browser organizes the HTML of a page so that JavaScript can change it live.",
    technicalDefinition: "A programming interface for web documents. It represents the page so that programs can change the document structure, style, and content.",
    realWorldAnalogy: "A map of a building that tells you exactly where every door, window, and wall is so you can remodel it.",
    relatedSlugs: ["html", "css"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model", type: "Docs", description: "How the DOM works." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Document_Object_Model", type: "Reference", description: "DOM background." }
    ]
  },
  {
    slug: "rest",
    term: "REST",
    fullForm: "Representational State Transfer",
    category: "Backend",
    eli5: "A common architectural style for APIs that uses standard HTTP methods to interact with data.",
    technicalDefinition: "An architectural style that defines a set of constraints to be used for creating web services.",
    realWorldAnalogy: "Using standard rules for communication, like sending letters with a specific format so the post office knows how to deliver them.",
    relatedSlugs: ["api", "http"],
    officialSites: [
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Representational_state_transfer", type: "Reference", description: "REST overview." },
      { name: "FreeCodeCamp", url: "https://www.freecodecamp.org/news/rest-api-design-best-practices/", type: "Guide", description: "Best practices for REST APIs." }
    ]
  },
  {
    slug: "jwt",
    term: "JWT",
    fullForm: "JSON Web Token",
    category: "Backend",
    eli5: "A secure way to pass information between two parties as a compact, self-contained JSON object.",
    technicalDefinition: "An open standard (RFC 7519) that defines a compact and self-contained way for securely transmitting information between parties as a JSON object.",
    realWorldAnalogy: "A secure digital ID card that proves who you are without you having to re-show your passport every time.",
    relatedSlugs: ["json", "http"],
    officialSites: [
      { name: "JWT.io", url: "https://jwt.io/", type: "Interactive", description: "Learn about and debug JWTs." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/JSON_Web_Token", type: "Reference", description: "JWT background." }
    ]
  },
  {
    slug: "mcp",
    term: "MCP",
    fullForm: "Model Context Protocol",
    category: "AI & Data",
    eli5: "A protocol that connects AI assistants to local or remote data and tools.",
    technicalDefinition: "An open standard that enables AI models to connect to data and tools in a standardized way.",
    realWorldAnalogy: "A universal adapter that lets any AI model plug into any data source.",
    relatedSlugs: ["llm", "api"],
    officialSites: [
      { name: "Model Context Protocol", url: "https://modelcontextprotocol.io/", type: "Docs", description: "Official protocol documentation." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Model_Context_Protocol", type: "Reference", description: "Community-maintained overview of MCP." }
    ]
  },
  {
    slug: "react",
    term: "React",
    fullForm: "React",
    category: "Frontend",
    eli5: "A popular JavaScript library for building user interfaces, focused on reusable components.",
    technicalDefinition: "A free and open-source front-end JavaScript library for building user interfaces based on components.",
    realWorldAnalogy: "Like building with LEGO blocks; you build reusable pieces and snap them together to create a full interface.",
    relatedSlugs: ["html", "css", "dom", "javascript"],
    officialSites: [
      { name: "React", url: "https://react.dev/", type: "Docs", description: "Official React documentation." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/React_(software)", type: "Reference", description: "Background on the library's history." }
    ]
  },
  {
    slug: "javascript",
    term: "JavaScript",
    fullForm: "JavaScript",
    category: "Frontend",
    eli5: "The programming language that runs inside web pages, making them interactive instead of static.",
    technicalDefinition: "A high-level, just-in-time compiled programming language that conforms to the ECMAScript standard and is one of the core technologies of the World Wide Web.",
    realWorldAnalogy: "If HTML is the skeleton of a page and CSS is its skin, JavaScript is the muscles that let it move.",
    relatedSlugs: ["html", "css", "dom", "react"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", type: "Docs", description: "The definitive JavaScript reference." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/JavaScript", type: "Reference", description: "History and language overview." }
    ]
  },
  {
    slug: "accessibility",
    term: "Accessibility",
    fullForm: "Accessibility (a11y)",
    category: "Frontend",
    eli5: "Building websites so that everyone can use them, including people who navigate with a keyboard, screen reader, or magnifier.",
    technicalDefinition: "The practice of designing and building web content that is perceivable, operable, understandable, and robust for users with disabilities, as defined by the Web Content Accessibility Guidelines (WCAG).",
    realWorldAnalogy: "Like adding curb cuts to sidewalks: they were built for wheelchairs, but everyone with a stroller or suitcase benefits too.",
    relatedSlugs: ["html", "dom"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn/Accessibility", type: "Guide", description: "Hands-on introduction to accessible markup." },
      { name: "W3C WAI", url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/", type: "Reference", description: "The official intro to web accessibility." }
    ]
  },
  {
    slug: "browser",
    term: "Browser",
    fullForm: "Web browser",
    category: "Frontend",
    eli5: "The app you use to visit websites, like Chrome, Firefox, or Safari. It downloads pages and turns code into what you see.",
    technicalDefinition: "An application program that provides a way to look at and interact with all the information on the World Wide Web, including rendering HTML, applying CSS, and executing JavaScript.",
    realWorldAnalogy: "Like a universal translator and stage crew rolled into one: it fetches the script and performs the whole show locally.",
    relatedSlugs: ["html", "dom", "javascript"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/Browser", type: "Reference", description: "Short definition of what a browser does." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Web_browser", type: "Reference", description: "History and comparison of browsers." }
    ]
  },
  {
    slug: "nodejs",
    term: "Node.js",
    fullForm: "Node.js",
    category: "Backend",
    eli5: "A way to run JavaScript outside the browser, which lets developers use one language for both the website and the server behind it.",
    technicalDefinition: "An open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser, built on the V8 engine with an event-driven, non-blocking I/O model.",
    realWorldAnalogy: "Like taking the engine out of a car and using it to power a boat: same JavaScript engine, different vehicle.",
    relatedSlugs: ["javascript", "cli"],
    officialSites: [
      { name: "Node.js", url: "https://nodejs.org/en/learn", type: "Docs", description: "Official Node.js learning resources." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Node.js", type: "Reference", description: "History and design of the runtime." }
    ]
  },
  {
    slug: "graphql",
    term: "GraphQL",
    fullForm: "GraphQL Query Language",
    category: "Backend",
    eli5: "A query language for APIs that lets the client ask for exactly the data it needs in a single request.",
    technicalDefinition: "An open-source data query and manipulation language for APIs, and a runtime for fulfilling queries with existing data, originally developed at Facebook.",
    realWorldAnalogy: "Instead of ordering a fixed combo meal (REST), you order à la carte and get exactly what you asked for, nothing more.",
    relatedSlugs: ["api", "rest", "json"],
    officialSites: [
      { name: "GraphQL", url: "https://graphql.org/learn/", type: "Docs", description: "Official GraphQL documentation." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/GraphQL", type: "Reference", description: "Background on the query language." }
    ]
  },
  {
    slug: "database",
    term: "Database",
    fullForm: "Database",
    category: "Backend",
    eli5: "An organized place where apps store their information so it can be searched and updated quickly.",
    technicalDefinition: "An organized collection of structured information, or data, typically stored electronically in a computer system and managed by a database management system (DBMS).",
    realWorldAnalogy: "Like a well-run filing cabinet with an index: any folder can be found in seconds without digging through every drawer.",
    relatedSlugs: ["sql", "nosql"],
    officialSites: [
      { name: "Oracle", url: "https://www.oracle.com/database/what-is-database/", type: "Guide", description: "Approachable explanation of databases." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Database", type: "Reference", description: "Reference overview of database concepts." }
    ]
  },
  {
    slug: "nosql",
    term: "NoSQL",
    fullForm: "Not only SQL",
    category: "Backend",
    eli5: "A family of databases that store data in flexible shapes rather than strict tables, good for rapidly changing apps.",
    technicalDefinition: "An approach to database design that permits storage and retrieval of data in formats other than the tabular relations used in relational databases.",
    realWorldAnalogy: "If SQL is a strict filing cabinet with fixed drawer sizes, NoSQL is a set of labeled boxes you can reshape as your stuff changes.",
    relatedSlugs: ["sql", "database", "json"],
    officialSites: [
      { name: "MongoDB", url: "https://www.mongodb.com/nosql-explained", type: "Guide", description: "Clear explainer on NoSQL databases." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/NoSQL", type: "Reference", description: "Overview of NoSQL types and history." }
    ]
  },
  {
    slug: "cache",
    term: "Cache",
    fullForm: "Cache / caching",
    category: "Backend",
    eli5: "A temporary copy of data kept close at hand so it can be served faster the next time it is requested.",
    technicalDefinition: "A hardware or software component that stores data so that future requests for that data can be served faster; the data stored in a cache might be the result of an earlier computation or a copy of data stored elsewhere.",
    realWorldAnalogy: "Like keeping your most-used spices on the counter instead of walking to the pantry every time you cook.",
    relatedSlugs: ["cpu", "gpu", "cdn"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Glossary/Cache", type: "Reference", description: "Glossary definition of caching." },
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/cdn/what-is-caching/", type: "Guide", description: "How web caching works in practice." }
    ]
  },
  {
    slug: "tcp-ip",
    term: "TCP/IP",
    fullForm: "Transmission Control Protocol / Internet Protocol",
    category: "Networking",
    eli5: "The basic set of rules that lets computers split messages into packets, route them across the internet, and reassemble them.",
    technicalDefinition: "The foundational communications model and protocol suite for the Internet, providing end-to-end data communication specifying how data should be packetized, addressed, transmitted, routed, and received.",
    realWorldAnalogy: "Like mailing a long letter as numbered postcards: they may travel different routes, but the receiver reassembles them in order.",
    relatedSlugs: ["dns", "http", "ip-address"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/", type: "Guide", description: "Explains TCP/IP in plain terms." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Internet_protocol_suite", type: "Reference", description: "Full reference on the protocol suite." }
    ]
  },
  {
    slug: "ip-address",
    term: "IP Address",
    fullForm: "Internet Protocol address",
    category: "Networking",
    eli5: "The numeric street address of a device on a network, so data knows exactly where to go.",
    technicalDefinition: "A numerical label assigned to each device connected to a computer network that uses the Internet Protocol for communication, serving identification and location addressing functions.",
    realWorldAnalogy: "Like a home address: unique to one place, so the mail (data) can find it.",
    relatedSlugs: ["dns", "tcp-ip"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/network-layer/what-is-an-ip-address/", type: "Guide", description: "Explains IP addresses for beginners." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/IP_address", type: "Reference", description: "Reference overview of IP addressing." }
    ]
  },
  {
    slug: "ssl-tls",
    term: "SSL/TLS",
    fullForm: "Secure Sockets Layer / Transport Layer Security",
    category: "Networking",
    eli5: "The technology behind the padlock in your browser: it scrambles data traveling between you and a website so others cannot read it.",
    technicalDefinition: "Cryptographic protocols designed to provide communications security over a computer network; TLS is the successor to SSL and enables encrypted, integrity-protected connections such as HTTPS.",
    realWorldAnalogy: "Like sending a letter inside a tamper-proof sealed envelope instead of a postcard anyone can read.",
    relatedSlugs: ["http", "dns"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/ssl/what-is-ssl/", type: "Guide", description: "Explains SSL/TLS encryption simply." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Transport_Layer_Security", type: "Reference", description: "Reference on the TLS protocol." }
    ]
  },
  {
    slug: "cdn",
    term: "CDN",
    fullForm: "Content Delivery Network",
    category: "Networking",
    eli5: "A network of servers spread around the world that keeps copies of website content so pages load faster nearby.",
    technicalDefinition: "A geographically distributed network of proxy servers and their data centers that deliver web content to users with high availability and performance by serving it from locations close to the user.",
    realWorldAnalogy: "Like a chain of regional warehouses: your package ships from the one nearest you, not the factory across the ocean.",
    relatedSlugs: ["dns", "http", "cache"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/cdn/what-is-a-cdn/", type: "Guide", description: "How a CDN speeds up websites." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Content_delivery_network", type: "Reference", description: "Reference overview of CDNs." }
    ]
  },
  {
    slug: "latency",
    term: "Latency",
    fullForm: "Network latency",
    category: "Networking",
    eli5: "The delay between asking for something and getting it back, like the pause after clicking a link.",
    technicalDefinition: "The time interval between a request being made and the response being received, a key measure of network and system performance often contrasted with bandwidth.",
    realWorldAnalogy: "Like the lag between shouting across a canyon and hearing the echo: distance and obstacles add delay.",
    relatedSlugs: ["cdn", "cache"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/performance/glossary/what-is-latency/", type: "Guide", description: "Explains latency versus bandwidth." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Latency_(engineering)", type: "Reference", description: "Reference overview of latency." }
    ]
  },
  {
    slug: "kubernetes",
    term: "Kubernetes",
    fullForm: "Kubernetes (K8s)",
    category: "DevOps",
    eli5: "A system that runs and manages many containers across many computers, restarting or replacing them automatically when things fail.",
    technicalDefinition: "An open-source container orchestration system for automating software deployment, scaling, and management of containerized applications, originally developed by Google.",
    realWorldAnalogy: "Like a harbor master coordinating a fleet of container ships: deciding which dock each goes to and rerouting when one breaks down.",
    relatedSlugs: ["docker", "cli"],
    officialSites: [
      { name: "Kubernetes", url: "https://kubernetes.io/docs/home/", type: "Docs", description: "Official Kubernetes documentation." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kubernetes", type: "Reference", description: "History and overview of Kubernetes." }
    ]
  },
  {
    slug: "linux",
    term: "Linux",
    fullForm: "Linux kernel",
    category: "DevOps",
    eli5: "A free, open-source operating system core that powers most servers, and that you control mainly by typing commands.",
    technicalDefinition: "An open-source, Unix-like operating system kernel first released by Linus Torvalds in 1991, widely used for servers, cloud infrastructure, and embedded devices.",
    realWorldAnalogy: "Like the engine block that dozens of different car brands (Ubuntu, Debian, Fedora) build their own vehicles around.",
    relatedSlugs: ["cli", "git"],
    officialSites: [
      { name: "kernel.org", url: "https://www.kernel.org/", type: "Docs", description: "The official home of the Linux kernel." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Linux", type: "Reference", description: "Overview of Linux's history and ecosystem." }
    ]
  },
  {
    slug: "ci-cd",
    term: "CI/CD",
    fullForm: "Continuous Integration / Continuous Delivery",
    category: "DevOps",
    eli5: "Automated pipelines that test and ship your code every time you save changes, instead of releasing by hand.",
    technicalDefinition: "A set of practices combining continuous integration (automatically building and testing every commit) with continuous delivery or deployment (automatically releasing changes that pass the pipeline).",
    realWorldAnalogy: "Like a factory conveyor belt with quality-check stations: each part is inspected and moves on automatically instead of being inspected in one giant batch.",
    relatedSlugs: ["git", "docker", "kubernetes"],
    officialSites: [
      { name: "Red Hat", url: "https://www.redhat.com/en/topics/devops/what-is-ci-cd", type: "Guide", description: "Clear explanation of CI/CD concepts." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/CI/CD", type: "Reference", description: "Reference overview of CI/CD practices." }
    ]
  },
  {
    slug: "open-source",
    term: "Open Source",
    fullForm: "Open-source software",
    category: "Core CS",
    eli5: "Software whose source code is public, so anyone can read, change, and share it, often built by communities.",
    technicalDefinition: "Software whose source code is released under a license granting users the rights to study, change, and distribute it to anyone and for any purpose, typically developed in a transparent, public manner.",
    realWorldAnalogy: "Like a community cookbook: anyone can read the recipes, tweak them, and contribute improvements back for everyone.",
    relatedSlugs: ["git", "linux"],
    officialSites: [
      { name: "Open Source Initiative", url: "https://opensource.org/docs/definition", type: "Docs", description: "The canonical Open Source Definition." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Open-source_software", type: "Reference", description: "History and culture of open-source software." }
    ]
  },
  {
    slug: "algorithm",
    term: "Algorithm",
    fullForm: "Algorithm",
    category: "Core CS",
    eli5: "A step-by-step recipe a computer follows to solve a problem, such as sorting a list or finding a route.",
    technicalDefinition: "A finite sequence of well-defined instructions, typically used to solve a class of problems or to perform a computation; analyzed in terms of time and space complexity.",
    realWorldAnalogy: "Like a cooking recipe: a precise order of steps that turns ingredients (input) into a dish (output).",
    relatedSlugs: ["cpu", "ram"],
    officialSites: [
      { name: "Khan Academy", url: "https://www.khanacademy.org/computing/computer-science/algorithms", type: "Interactive", description: "Free interactive algorithms course." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Algorithm", type: "Reference", description: "Reference overview of algorithms." }
    ]
  },
  {
    slug: "compiler",
    term: "Compiler",
    fullForm: "Compiler",
    category: "Core CS",
    eli5: "A program that translates human-written code into instructions a computer can actually run.",
    technicalDefinition: "A program that translates source code written in a high-level programming language into a lower-level target language, such as machine code, often reporting errors along the way.",
    realWorldAnalogy: "Like a translator converting a handwritten letter into Braille: same meaning, format the reader understands.",
    relatedSlugs: ["cpu", "cli"],
    officialSites: [
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Compiler", type: "Reference", description: "Reference overview of compilers." },
      { name: "LLVM", url: "https://llvm.org/docs/GettingStartedTutorials.html", type: "Docs", description: "Official tutorials from a real compiler project." }
    ]
  },
  {
    slug: "encryption",
    term: "Encryption",
    fullForm: "Encryption",
    category: "Core CS",
    eli5: "Scrambling data with a secret key so only someone with the right key can unscramble and read it.",
    technicalDefinition: "The process of encoding information using a cryptographic algorithm and key so that only authorized parties can decode it, fundamental to securing communication and storage.",
    realWorldAnalogy: "Like a diary with a combination lock: anyone can carry it around, but only the person who knows the combination can read inside.",
    relatedSlugs: ["ssl-tls", "jwt"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/ssl/what-is-encryption/", type: "Guide", description: "Explains encryption without heavy math." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Encryption", type: "Reference", description: "Reference overview of encryption." }
    ]
  },
  {
    slug: "websocket",
    term: "WebSocket",
    fullForm: "WebSocket",
    category: "Backend",
    eli5: "A connection that stays open between a browser and a server so they can push messages to each other instantly, like a live chat.",
    technicalDefinition: "A computer communications protocol providing full-duplex communication channels over a single, long-lived TCP connection, standardized by the IETF in RFC 6455.",
    realWorldAnalogy: "A phone call that stays connected while both people talk anytime, versus HTTP's walkie-talkie style of pressing send each time.",
    relatedSlugs: ["http", "api", "tcp-ip"],
    officialSites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API", type: "Docs", description: "Guide to the WebSocket API." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/WebSocket", type: "Reference", description: "Reference overview of the protocol." }
    ]
  },
  {
    slug: "virtual-machine",
    term: "Virtual Machine",
    fullForm: "Virtual Machine (VM)",
    category: "Core CS",
    eli5: "A complete computer simulated in software, running inside a real one, so several 'computers' can share one machine.",
    technicalDefinition: "The virtualization or emulation of a computer system, providing the functionality of a physical computer by abstracting hardware resources through a hypervisor.",
    realWorldAnalogy: "Like an apartment building: one physical building (the host machine) contains many fully separate homes (VMs) with their own utilities.",
    relatedSlugs: ["docker", "kubernetes", "ram"],
    officialSites: [
      { name: "VMware", url: "https://www.vmware.com/topics/glossary/content/virtual-machine.html", type: "Guide", description: "Practical explainer on virtual machines." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Virtual_machine", type: "Reference", description: "Reference overview of VM concepts." }
    ]
  },
  {
    slug: "bandwidth",
    term: "Bandwidth",
    fullForm: "Bandwidth",
    category: "Networking",
    eli5: "The maximum amount of data a connection can carry at once, like how many lanes a highway has.",
    technicalDefinition: "The maximum rate of data transfer across a given path or connection, typically measured in bits per second, and distinct from latency.",
    realWorldAnalogy: "A wide highway with many lanes can move far more cars per hour than a narrow road, even at the same speed limit.",
    relatedSlugs: ["latency", "cdn"],
    officialSites: [
      { name: "Cloudflare", url: "https://www.cloudflare.com/learning/network-layer/bandwidth-vs-speed-vs-throughput/", type: "Guide", description: "Untangles bandwidth, speed, and throughput." },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Bandwidth_(computing)", type: "Reference", description: "Reference overview of bandwidth." }
    ]
  }
];
