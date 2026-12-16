/**
 * Featured Work copy and imagery for the service pages.
 *
 * This section replaces the Case Studies section on every service page. The
 * case study markup is commented out in each page rather than deleted, so it
 * can be restored once new case study content is ready.
 *
 * The "custom-fabrication", "specialty-entertainment" and "entertainment"
 * entries carry their own copy and photography. Every other entry is still a
 * placeholder built from the same template with the service name swapped in,
 * over a shared image set. As real copy and imagery arrive per service, replace
 * that entry’s lead, paragraphs and images, moving assets to
 * /services/<slug>/featured/ to match the house layout.
 *
 * House style: no en dashes or em dashes anywhere in client-facing text.
 */

export interface FeaturedWorkImage {
  src: string;
  alt: string;
  /** Eyebrow shown over the image. */
  client: string;
  /** Headline shown over the image. */
  title: string;
}

export interface FeaturedWorkContent {
  /** First half of the H2. */
  title: string;
  /** Second half of the H2, rendered in the brand purple. */
  titleAccent: string;
  /** Line directly under the H2. */
  subtitle: string;
  /** Opening body copy, centered under the subtitle. */
  lead: string;
  /** Body copy rendered as the numbered columns under the carousel. */
  paragraphs: string[];
  /** Closing line, styled as a statement rather than body copy. */
  closing: string;
  images: FeaturedWorkImage[];
}

export const featuredWork: Record<string, FeaturedWorkContent> = {
  "audio-visual": {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s audio visual work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/audio-visual/featured/featured-01.jpg",
        alt: "Two LED screens and a branded lectern set for the YMCA Annual Y Champions Celebration under blue lit stone arches",
        client: "YMCA",
        title: "Y Champions Celebration",
      },
      {
        src: "/services/audio-visual/featured/featured-02.jpg",
        alt: "A+E Networks concert stage with twin projection screens, overhead truss lighting and rows of clear ghost chairs",
        client: "A+E Networks",
        title: "Concert Stage and Twin Screens",
      },
      {
        src: "/services/audio-visual/featured/featured-03.jpg",
        alt: "Virtusa Virtuosity 2016 ballroom with branded stage backdrop and welcome screens on stands around white tables",
        client: "Virtusa",
        title: "Virtuosity 2016 Conference",
      },
      {
        src: "/services/audio-visual/featured/featured-04.jpg",
        alt: "A.T. Kearney Consumers at 250 panel set with a printed backdrop flanked by two screens on floor stands",
        client: "A.T. Kearney",
        title: "Consumers at 250 Panel",
      },
      {
        src: "/services/audio-visual/featured/featured-05.jpg",
        alt: "Packed audience facing a large LED screen and side monitors during a keynote in a historic hall with murals",
        client: "",
        title: "Keynote in a Historic Hall",
      },
    ],
  },
  "custom-fabrication": {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s custom fabrication work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/custom-fabrication/featured/persol.jpg",
        alt: "Persol pop up kiosk with custom signpost and display shelving on the Brooklyn waterfront",
        client: "Persol",
        title: "Brooklyn Waterfront Pop Up",
      },
      {
        src: "/services/custom-fabrication/featured/clase-azul.jpg",
        alt: "Clase Azul fluted navy and gold bar with glass display shelving at an outdoor activation",
        client: "Clase Azul",
        title: "Outdoor Tasting Bar",
      },
      {
        src: "/services/custom-fabrication/featured/buzzworthy.jpg",
        alt: "Buzzworthy branded kiosk with illuminated hexagonal backdrop and custom counter",
        client: "Buzzworthy",
        title: "Hexagonal Activation Kiosk",
      },
      {
        src: "/services/custom-fabrication/featured/skullcandy.jpg",
        alt: "Skullcandy arch installation with radiating linear lighting and a custom display plinth",
        client: "Skullcandy",
        title: "Illuminated Arch Installation",
      },
      {
        src: "/services/custom-fabrication/featured/amc.jpg",
        alt: "Acne Studios pink Acne Paper kiosk with custom shelving displaying publications outdoors",
        client: "Acne Studios",
        title: "Acne Paper Autoportrait Kiosk",
      },
      {
        src: "/services/custom-fabrication/featured/maelys.jpg",
        alt: "Maelys retail launch display with custom branded counter and oversized product graphic",
        client: "Maelys",
        title: "Retail Product Launch Display",
      },
    ],
  },
  "design-decor": {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s design and decor work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/design-decor/featured/featured-01.png",
        alt: "Navy and gold gala table with gold chargers, white lilies, pearl strands and candlelight beside a checkered dance floor",
        client: "",
        title: "Navy and Gold Gala Tablescape",
      },
      {
        src: "/services/design-decor/featured/featured-02.png",
        alt: "Ballroom dinner for the FAB Airport Food and Beverage Awards with long tables, metallic chairs and three branded screens",
        client: "FAB Awards",
        title: "Airport Food and Beverage Awards",
      },
      {
        src: "/services/design-decor/featured/featured-03.png",
        alt: "Gothic hall dinner with blue uplit stone arches, stained glass windows and round tables around a white dance floor",
        client: "",
        title: "Gothic Hall Dinner",
      },
      {
        src: "/services/design-decor/featured/featured-04.png",
        alt: "Winter wonderland holiday party with giant snowflakes, a white flocked tree, twinkle lights and a white dance floor",
        client: "",
        title: "Winter Wonderland Holiday Party",
      },
    ],
  },
  entertainment: {
    title: "Featured",
    titleAccent: "Experiences",
    subtitle: "Where Vision Becomes Experience",
    lead: "Step inside a world of entertainment without limits.",
    paragraphs: [
      "MME Worldwide curates and produces extraordinary entertainment experiences designed to transform an event, energize a room, and create moments guests remember long after the night is over.",
      "From the first creative concept through the final experience, every detail is thoughtfully considered and seamlessly produced. Creative direction, talent curation, casting, choreography, technical production, custom fabrication, rehearsals, staffing, show management, and onsite execution come together under one creative vision.",
      "Our entertainment portfolio spans live performances, specialty and strolling performers, aerialists and acrobats, dancers, musicians, magicians and mentalists, luxury casino experiences, carnival and midway attractions, interactive sports games and challenges, arcade experiences, simulators, photo booths, 360 degree video experiences, AI powered photo activations, immersive technology, and custom designed guest experiences.",
      "From the sophistication of a beautifully produced casino floor to the energy of an elevated carnival, the excitement of interactive sports and gaming, or the unexpected arrival of a roaming performer, MME creates layers of discovery throughout the event, giving guests something to watch, something to experience, and something to become part of.",
      "We don’t simply provide entertainment. We create the moments that become the experience.",
    ],
    closing: "One Vision. Endless Possibilities. One Extraordinary Experience.",
    images: [
      {
        src: "/services/entertainment/featured/featured-01.jpg",
        alt: "Costumed dealer carrying a roving roulette table through black tie guests at a gala",
        client: "Casino Experiences",
        title: "Roving Roulette on the Floor",
      },
      {
        src: "/services/entertainment/featured/featured-02.jpg",
        alt: "Guest riding a surf simulator on an inflatable wave between palm trees at sunset",
        client: "Inflatable Experiences & Attractions",
        title: "Surf Simulator at Sunset",
      },
      {
        src: "/services/entertainment/featured/featured-03.jpg",
        alt: "Guests playing table tennis on a glowing blue table at a night time activation",
        client: "Sports & Competitive Experiences",
        title: "Glow Table Tennis After Dark",
      },
      {
        src: "/services/entertainment/featured/featured-04.jpg",
        alt: "Branded kiosk and green screen station set among planting in a courtyard activation",
        client: "Photo Activations & Immersive Content Experiences",
        title: "Courtyard Capture Station",
      },
      {
        src: "/services/entertainment/featured/featured-05.jpg",
        alt: "Illuminated digital display tower running brand content in a retail concourse",
        client: "Digital Engagement & Interactive Technology",
        title: "Digital Tower in the Concourse",
      },
      {
        src: "/services/entertainment/featured/featured-06.jpg",
        alt: "Green screen studio rigged with lighting and cameras for on site content capture",
        client: "Photo Activations & Immersive Content Experiences",
        title: "On Site Content Studio",
      },
    ],
  },
  lighting: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s lighting work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/lighting/featured/featured-01.png",
        alt: "Global Volatility Summit theater with colorful projection mapping on the columns and a stage under a stained glass dome",
        client: "",
        title: "Global Volatility Summit",
      },
      {
        src: "/services/lighting/featured/featured-02.jpg",
        alt: "Magenta wash and patterned gobo lighting across arched windows above a marble staircase dressed with candles and vines",
        client: "",
        title: "Magenta Gobo Reception",
      },
      {
        src: "/services/lighting/featured/featured-03.png",
        alt: "Snowflake gobo projections over columns and ceiling around a glowing holiday bar with an ice sculpture skyline",
        client: "",
        title: "Snowflake Holiday Party",
      },
      {
        src: "/services/lighting/featured/featured-04.jpg",
        alt: "Warm amber uplighting and ceiling gobos over long dinner tables at the FAB Airport Food and Beverage Awards",
        client: "FAB Awards",
        title: "Warm Ballroom Uplighting",
      },
    ],
  },
  logistics: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s logistics work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/logistics/featured/persol.jpg",
        alt: "Persol pop up kiosk with custom signpost and display shelving on the Brooklyn waterfront",
        client: "Persol",
        title: "Brooklyn Waterfront Pop Up",
      },
      {
        src: "/services/logistics/featured/clase-azul.jpg",
        alt: "Clase Azul fluted navy and gold bar with glass display shelving at an outdoor activation",
        client: "Clase Azul",
        title: "Outdoor Tasting Bar",
      },
      {
        src: "/services/logistics/featured/buzzworthy.jpg",
        alt: "Buzzworthy branded kiosk with illuminated hexagonal backdrop and custom counter",
        client: "Buzzworthy",
        title: "Hexagonal Activation Kiosk",
      },
      {
        src: "/services/logistics/featured/skullcandy.jpg",
        alt: "Skullcandy arch installation with radiating linear lighting and a custom display plinth",
        client: "Skullcandy",
        title: "Illuminated Arch Installation",
      },
      {
        src: "/services/logistics/featured/amc.jpg",
        alt: "Acne Studios pink Acne Paper kiosk with custom shelving displaying publications outdoors",
        client: "Acne Studios",
        title: "Acne Paper Autoportrait Kiosk",
      },
      {
        src: "/services/logistics/featured/maelys.jpg",
        alt: "Maelys retail launch display with custom branded counter and oversized product graphic",
        client: "Maelys",
        title: "Retail Product Launch Display",
      },
    ],
  },
  "musical-entertainment": {
    title: "Featured",
    titleAccent: "Musical Entertainment",
    subtitle: "Exceptional Talent. Unforgettable Performances.",
    lead: "Discover a selection of MME Worldwide’s featured musical artists, ensembles, bands, and specialty performers, curated to create extraordinary moments for every occasion.",
    paragraphs: [
      "From sophisticated jazz ensembles and string quartets to high energy bands, DJs, vocalists, electric musicians, orchestras, and headline talent, MME brings together exceptional performers selected to complement each event, audience, and atmosphere.",
      "Whether setting the tone for an elegant cocktail reception, energizing a corporate celebration, creating a memorable brand moment, or delivering a show stopping headline performance, every musical experience is thoughtfully curated from the first note to the final encore.",
      "For more than 30 years, music and entertainment have been at the heart of MME Worldwide, connecting audiences, creating energy, and transforming events through the power of live performance.",
    ],
    closing: "Discover the Artists. Experience the Music. Remember the Moment.",
    images: [
      {
        src: "/services/musical-entertainment/featured/persol.jpg",
        alt: "Persol pop up kiosk with custom signpost and display shelving on the Brooklyn waterfront",
        client: "Persol",
        title: "Brooklyn Waterfront Pop Up",
      },
      {
        src: "/services/musical-entertainment/featured/clase-azul.jpg",
        alt: "Clase Azul fluted navy and gold bar with glass display shelving at an outdoor activation",
        client: "Clase Azul",
        title: "Outdoor Tasting Bar",
      },
      {
        src: "/services/musical-entertainment/featured/buzzworthy.jpg",
        alt: "Buzzworthy branded kiosk with illuminated hexagonal backdrop and custom counter",
        client: "Buzzworthy",
        title: "Hexagonal Activation Kiosk",
      },
      {
        src: "/services/musical-entertainment/featured/skullcandy.jpg",
        alt: "Skullcandy arch installation with radiating linear lighting and a custom display plinth",
        client: "Skullcandy",
        title: "Illuminated Arch Installation",
      },
      {
        src: "/services/musical-entertainment/featured/amc.jpg",
        alt: "Acne Studios pink Acne Paper kiosk with custom shelving displaying publications outdoors",
        client: "Acne Studios",
        title: "Acne Paper Autoportrait Kiosk",
      },
      {
        src: "/services/musical-entertainment/featured/maelys.jpg",
        alt: "Maelys retail launch display with custom branded counter and oversized product graphic",
        client: "Maelys",
        title: "Retail Product Launch Display",
      },
    ],
  },
  printing: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s printing work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/printing/featured/camus.jpg",
        alt: "Camus branded bar front with printed black and gold panel graphics",
        client: "Camus",
        title: "Branded Bar Graphics",
      },
      {
        src: "/services/printing/featured/estee-lauder.jpg",
        alt: "The Estée Edit curved wall with printed collage graphics and brand lettering",
        client: "Estée Lauder",
        title: "The Estée Edit Wall Graphics",
      },
      {
        src: "/services/printing/featured/freedom-chess.jpg",
        alt: "FIDE World Rapid and Blitz Championships printed sponsor backdrop with chess artwork",
        client: "FIDE World Championships",
        title: "Printed Sponsor Backdrop",
      },
      {
        src: "/services/printing/featured/lebron-james.jpg",
        alt: "Retail display installation with printed silhouette wall graphics and lit product niches",
        client: "LeBron James",
        title: "Retail Display Graphics",
      },
      {
        src: "/services/printing/featured/michael-jordan.jpg",
        alt: "Hotel lobby hedge wall with the Jumpman logo applied over printed brand graphics",
        client: "Jordan Brand",
        title: "Lobby Hedge Wall Logo",
      },
      {
        src: "/services/printing/featured/money-channel.jpg",
        alt: "Printed pull up banners and table graphics for an investor summit exhibit floor",
        client: "Money Channel",
        title: "Event Banner Printing",
      },
      {
        src: "/services/printing/featured/swiss.jpg",
        alt: "Swiss Re printed welcome wall with large format lettering above a reception counter",
        client: "Swiss Re",
        title: "Printed Welcome Wall",
      },
      {
        src: "/services/printing/featured/ymca.jpg",
        alt: "YMCA retractable banner series with printed portraits lining an event corridor",
        client: "YMCA",
        title: "Retractable Banner Series",
      },
    ],
  },
  props: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s props work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/props/featured/featured-01.png",
        alt: "Holiday prop vignette with a glittering reindeer, stacked snowmen, a decorated tree, poinsettias and a gingerbread cutout",
        client: "",
        title: "Holiday Prop Vignette",
      },
      {
        src: "/services/props/featured/featured-02.jpg",
        alt: "MongoDB Central Park winter scene with topiaries, a snowy fountain, a park bench and a taxi cutout",
        client: "MongoDB",
        title: "Central Park Winter Scene",
      },
      {
        src: "/services/props/featured/featured-03.jpg",
        alt: "Gold shell back lounge chairs and a lantern side table in front of a Univision 41 step and repeat backdrop",
        client: "Univision 41",
        title: "Gold Lounge Set",
      },
    ],
  },
  rentals: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s rentals work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/rentals/featured/featured-01.jpg",
        alt: "Gold shell back lounge chairs and a gold side table in front of a Univision 41 step and repeat backdrop",
        client: "Univision 41",
        title: "Gold Shell Lounge Chairs",
      },
      {
        src: "/services/rentals/featured/featured-02.png",
        alt: "Black tufted Victorian sofas, armchairs and gold glass side tables in a wood paneled room with stained glass windows",
        client: "",
        title: "Victorian Leather Lounge",
      },
      {
        src: "/services/rentals/featured/featured-03.png",
        alt: "Clawfoot tub filled with miniature champagne bottles beside a bar cart, hydrangeas and gold fringe decor",
        client: "",
        title: "Clawfoot Tub Champagne Display",
      },
    ],
  },
  "specialty-entertainment": {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide specialty entertainment work, where bold ideas are staged as live moments guests remember.",
    paragraphs: [
      "From first concept and creative development through casting, costume direction, choreography, rehearsal, show calling, and the night itself, every project reflects our commitment to craft, invention, and detail.",
      "Working alongside leading brands, agencies, planners, and creative teams, MME brings ambitious ideas to life through aerial and acrobatic performance, living art, fire and light, immersive characters, and productions built for one room on one night.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/specialty-entertainment/featured/featured-01.jpg",
        alt: "Fire and sparkler performers framing a red carpet arrival between lit columns",
        client: "Fire & Pyrotechnics",
        title: "Sparkler Entrance on the Red Carpet",
      },
      {
        src: "/services/specialty-entertainment/featured/featured-02.jpg",
        alt: "Three dancers opening gold wing costumes across a ballroom floor",
        client: "Specialty Dancers",
        title: "Gold Wing Ballroom Set",
      },
      {
        src: "/services/specialty-entertainment/featured/featured-03.jpg",
        alt: "Living art hostesses in lampshade headpieces greeting guests with bubble spheres at the bar",
        client: "Living Art",
        title: "Bubble Hostesses at the Bar",
      },
      {
        src: "/services/specialty-entertainment/featured/featured-04.jpg",
        alt: "Hand balancing acrobat holding a pose above a plinth in a blue lit hall",
        client: "Aerial & Acrobatic",
        title: "Hand Balance Under the Dome",
      },
      {
        src: "/services/specialty-entertainment/featured/featured-05.jpg",
        alt: "Carnival dancers in blue and orange feathered headdresses welcoming guests",
        client: "Themed Production",
        title: "Carnival Welcome",
      },
      {
        src: "/services/specialty-entertainment/featured/featured-06.jpg",
        alt: "Body painted performers holding empty frames against a floral gallery wall",
        client: "Living Art",
        title: "Framed Floral Portrait Wall",
      },
    ],
  },
  staging: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s staging work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/staging/featured/featured-01.png",
        alt: "Raised stage with lavender sofas and a curved coffee table set for a televised talk show taping in a grand arched hall",
        client: "",
        title: "Television Talk Show Set",
      },
      {
        src: "/services/staging/featured/featured-02.jpg",
        alt: "Samsung Smart TV living room set built on a raised stage under a truss with moving lights and a large screen",
        client: "Samsung",
        title: "Smart TV Living Room Stage",
      },
      {
        src: "/services/staging/featured/featured-03.png",
        alt: "Chime and For Oak Cliff panel stage with a mint green backdrop, two chairs and dried palm decor",
        client: "Chime",
        title: "Financial Progress Month Panel",
      },
      {
        src: "/services/staging/featured/featured-04.png",
        alt: "Tiered performance stage with instruments between two giant illuminated LED head sculptures above dinner tables",
        client: "",
        title: "Tiered Performance Stage",
      },
    ],
  },
  themes: {
    title: "Featured",
    titleAccent: "Work",
    subtitle: "From Vision to Reality",
    lead: "Explore a selection of MME Worldwide’s themes work, where bold ideas are transformed into exceptional physical experiences.",
    paragraphs: [
      "From initial concept and creative development through design, engineering, fabrication, finishing, installation, and final execution, every project reflects our commitment to craftsmanship, innovation, and detail.",
      "Working alongside leading brands, agencies, designers, and creative teams, MME brings complex visions to life through custom-built environments, experiential activations, scenic installations, branded spaces, and one-of-a-kind experiences.",
    ],
    closing: "One vision. One creative partner. From concept to completion.",
    images: [
      {
        src: "/services/themes/featured/featured-01.png",
        alt: "Enchanted garden walkway with giant flowers, oversized mushrooms and paper birds on a purple carpet",
        client: "",
        title: "Enchanted Garden Walkway",
      },
      {
        src: "/services/themes/featured/featured-02.png",
        alt: "Candlelit speakeasy lounge with barrel tables, a checkered floor, portraits and a back bar",
        client: "",
        title: "Speakeasy Lounge",
      },
      {
        src: "/services/themes/featured/featured-03.png",
        alt: "Circus theme with a marquee light up CIRCUS sign and tiger and camel props in fezzes against a night skyline",
        client: "",
        title: "Circus Night",
      },
      {
        src: "/services/themes/featured/featured-04.png",
        alt: "Venetian masquerade performers in masks, powdered wigs and period costumes in front of a Venice bridge backdrop",
        client: "",
        title: "Venetian Masquerade",
      },
    ],
  },
};
