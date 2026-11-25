import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  Image,
  Pressable,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

const rockyPortrait = require('./assets/rocky-portrait-optimized.jpg');

const albums = [
  {
    id: 'live-love',
    title: 'LIVE.LOVE.A$AP',
    shortTitle: 'Live. Love. A$AP',
    year: '2011',
    type: 'BREAKTHROUGH MIXTAPE',
    cover: require('./assets/live-love-cover.jpg'),
    accent: '#b59aff',
    background: '#201b2b',
    text: '#f5f0ff',
    muted: '#b7aecb',
    summary:
      'The hazy, Houston-influenced introduction that brought Harlem’s coolest new voice to the world.',
    facts: [
      ['A new voice', 'Released online for free on October 31, 2011, the tape quickly became a word-of-mouth phenomenon.'],
      ['Southern comfort', 'Houston chopped-and-screwed sounds meet Harlem lyricism, with production from Clams Casino, SpaceGhostPurrp and more.'],
      ['The first impression', '“Peso” and “Purple Swag” helped turn Rocky into one of rap’s most talked-about new artists.'],
    ],
    tracks: [
      { title: 'Palace', note: 'The opening track sets the tape’s woozy, atmospheric tone.' },
      { title: 'Peso', note: '“Peso” was Rocky’s breakout single and earned early radio play in New York.' },
      { title: 'Bass' },
      { title: 'Wassup', note: 'Clams Casino built the track around his dreamy, instantly recognizable production style.' },
      { title: 'Brand New Guy', feature: 'ScHoolboy Q' },
      { title: 'Purple Swag: Chapter 2', feature: 'SpaceGhostPurrp' },
      { title: 'Get Lit' },
      { title: 'Trilla' },
      { title: 'Keep It G' },
      { title: 'Kissin’ Pink' },
      { title: 'Houston Old Head' },
      { title: 'Acid Drip' },
      { title: 'Leaf' },
      { title: 'Roll One Up' },
      { title: 'Demons' },
      { title: 'Out of This World' },
    ],
  },
  {
    id: 'long-live',
    title: 'LONG.LIVE.A$AP',
    shortTitle: 'Long. Live. A$AP',
    year: '2013',
    type: 'DEBUT STUDIO ALBUM',
    cover: require('./assets/long-live-cover.jpg'),
    accent: '#e5a56e',
    background: '#2b211b',
    text: '#fff5e9',
    muted: '#c4aa96',
    summary:
      'A widescreen debut: cloud-rap atmosphere, arena-sized hooks and an all-star New York posse cut.',
    facts: [
      ['A chart-topper', 'Rocky’s first studio album debuted at No. 1 on the Billboard 200.'],
      ['One very long train', '“1 Train” brings together Rocky, Kendrick Lamar, Joey Bada$$, Yelawolf, Danny Brown and Action Bronson.'],
      ['Two versions', 'The deluxe edition adds four tracks, including “Jodye” and “I Come Apart.”'],
    ],
    tracks: [
      { title: 'Long Live A$AP' },
      { title: 'Goldie', note: 'The glossy, self-assured single was produced by Hit-Boy.' },
      { title: 'PMW', feature: 'ScHoolboy Q' },
      { title: 'LVL', note: 'Clams Casino produced this atmospheric highlight.' },
      { title: 'Hell', feature: 'Santigold' },
      { title: 'Pain', feature: 'OverDoz' },
      { title: 'F**kin’ Problems', feature: 'Drake, 2 Chainz & Kendrick Lamar' },
      { title: 'Wild for the Night', feature: 'Skrillex & Birdy Nam Nam' },
      { title: '1 Train', feature: 'Kendrick Lamar, Joey Bada$$, Yelawolf, Danny Brown & Action Bronson', note: 'The six-MC relay was produced by Hit-Boy and became a standout posse cut.' },
      { title: 'Fashion Killa' },
      { title: 'Phoenix' },
      { title: 'Suddenly' },
    ],
    deluxeTracks: [
      { title: 'Jodye', note: 'A bonus track produced by Joey Fatts, Lord Flacko and Hector Delgado.' },
      { title: 'Ghetto Symphony', feature: 'Gunplay & A$AP Ferg' },
      { title: 'Angels' },
      { title: 'I Come Apart', feature: 'Florence Welch' },
    ],
  },
  {
    id: 'alla',
    title: 'AT.LONG.LAST.A$AP',
    shortTitle: 'At. Long. Last. A$AP',
    year: '2015',
    type: 'SECOND STUDIO ALBUM',
    cover: require('./assets/alla-cover.jpg'),
    accent: '#d99aaa',
    background: '#2b1d25',
    text: '#fff1f4',
    muted: '#c4a6ad',
    summary:
      'A psychedelic trip through love, loss and late-night Los Angeles, with Rocky leaning into his experimental side.',
    facts: [
      ['A dedication', 'The title nods to A$AP Yams, Rocky’s mentor and A$AP Mob co-founder, who died in 2015.'],
      ['A new collaborator', 'Joe Fox, whom Rocky met on the streets of London, appears across several songs.'],
      ['A chart return', 'The album became Rocky’s second consecutive No. 1 debut on the Billboard 200.'],
    ],
    tracks: [
      { title: 'Holy Ghost', feature: 'Joe Fox' },
      { title: 'Canal St.', note: 'A rework of Bones’ “Dirt,” the track puts a new spin on an underground favorite.' },
      { title: 'Fine Whine', feature: 'Joe Fox, M.I.A. & Future' },
      { title: 'L$D', note: 'The self-directed “L$D” video earned a Grammy nomination for Best Music Video.' },
      { title: 'Excuse Me' },
      { title: 'JD', feature: 'Brent Faiyaz' },
      { title: 'Lord Pretty Flacko Jodye 2' },
      { title: 'Electric Body', feature: 'ScHoolboy Q' },
      { title: 'Jukebox Joints', feature: 'Joe Fox & Kanye West', note: 'Kanye West appears on this soul-sampled, two-part album centerpiece.' },
      { title: 'Max B' },
      { title: 'Pharsyde' },
      { title: 'Wavybone', feature: 'Juicy J & UGK' },
      { title: 'West Side Highway', feature: 'James Fauntleroy' },
      { title: 'Better Things' },
      { title: 'M’$' },
      { title: 'Dreams (Interlude)' },
      { title: 'Everyday', feature: 'Rod Stewart, Miguel & Mark Ronson' },
      { title: 'Back Home', feature: 'A$AP Yams, A$AP Nast & A$AP Twelvyy' },
    ],
  },
  {
    id: 'testing',
    title: 'TESTING',
    shortTitle: 'Testing',
    year: '2018',
    type: 'THIRD STUDIO ALBUM',
    cover: require('./assets/testing-cover.jpg'),
    accent: '#f0826e',
    background: '#2c1e1b',
    text: '#fff3ee',
    muted: '#c3a69e',
    summary:
      'An art-school experiment in restless sounds, left turns and the pleasure of not having all the answers.',
    facts: [
      ['Third straight top five', 'Testing debuted at No. 4 on the Billboard 200, extending Rocky’s run of consecutive top-five albums.'],
      ['A different kind of cover', 'The cover photograph, featuring ten shadowy figures, was taken by Houston-based creative director Cary Fagan.'],
      ['Testing new sounds', 'Rocky said the album was about experimenting instead of chasing the sound of the charts.'],
    ],
    tracks: [
      { title: 'Distorted Records' },
      { title: 'A$AP Forever', feature: 'Moby', note: 'The single samples Moby’s “Porcelain”; the video shifts from Harlem imagery into surreal visuals.' },
      { title: 'Tony Tone' },
      { title: 'Fukk Sleep', feature: 'FKA twigs' },
      { title: 'Praise the Lord (Da Shine)', feature: 'Skepta', note: 'The bouncy transatlantic collaboration became one of the album’s biggest hits.' },
      { title: 'CallD', feature: 'Kodak Black' },
      { title: 'Buck Shots' },
      { title: 'Gunz N Butter', feature: 'Juicy J' },
      { title: 'Brotha Man', feature: 'French Montana' },
      { title: 'OG Beeper' },
      { title: 'Kids Turned Out Fine', note: 'Its hazy, psychedelic video was directed by Dexter Navy.' },
      { title: 'Hun43rd' },
      { title: 'Changes' },
      { title: 'Black Tux, White Collar' },
      { title: 'Purity', feature: 'Frank Ocean', note: 'The album closes with an extended, reflective collaboration with Frank Ocean.' },
    ],
  },
  {
    id: 'dont-be-dumb',
    title: 'DON’T BE DUMB',
    shortTitle: 'Don’t Be Dumb',
    year: '2026',
    type: 'FOURTH STUDIO ALBUM',
    cover: require('./assets/dont-be-dumb-cover.jpg'),
    accent: '#d8bd8b',
    background: '#25231f',
    text: '#f8f4eb',
    muted: '#bcb6a9',
    summary:
      'A long-awaited, shape-shifting return that moves from punk-tinged energy to cinematic, offbeat storytelling.',
    facts: [
      ['A No. 1 return', 'The album debuted at No. 1 on the Billboard 200, giving Rocky his third chart-topper.'],
      ['A Burton cover', 'The album cover was designed and illustrated by filmmaker Tim Burton.'],
      ['Look a little closer', 'Rocky released interactive 360-degree visualizers for every track after the album arrived.'],
    ],
    tracks: [
      { title: 'Order of Protection' },
      { title: 'Helicopter', note: 'The song interpolates Petey Pablo’s 2001 hit “Raise Up.”' },
      { title: 'Interrogation (Skit)' },
      { title: 'Stole Ya Flow' },
      { title: 'Stay Here 4 Life', feature: 'Brent Faiyaz' },
      { title: 'Playa' },
      { title: 'No Trespassing' },
      { title: 'Stop Snitching', feature: 'BossMan Dlow & Sauce Walka' },
      { title: 'STFU', feature: 'Slay Squad' },
      { title: 'Punk Rocky', note: 'The video stars Winona Ryder and was co-directed by Rocky.' },
      { title: 'Air Force (Black DeMarco)' },
      { title: 'Whiskey (Release Me)', feature: 'Gorillaz & Westside Gunn', note: 'Tim Burton appears in the video for “Whiskey” and “Air Force.”' },
      { title: 'Robbery', feature: 'Doechii' },
      { title: 'Don’t Be Dumb / Trip Baby' },
      { title: 'The End', feature: 'will.i.am & Jessica Pratt' },
    ],
  },
];

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#101112' },
  scroll: { flexGrow: 1 },
  shell: { width: '100%', maxWidth: 1200, alignSelf: 'center', paddingHorizontal: 32 },
  header: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    minHeight: 88,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordmark: { color: '#f5f0e9', fontWeight: '800', fontSize: 17, letterSpacing: 1.1 },
  nav: { color: '#b9b3ad', fontSize: 10, letterSpacing: 1.5, fontWeight: '700', backgroundColor: '#ffffff0a', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999 },
  eyebrow: { fontSize: 10, letterSpacing: 2.3, fontWeight: '700' },
  hero: { flexDirection: 'row', alignItems: 'center', paddingTop: 48, paddingBottom: 88, gap: 64 },
  heroCopy: { flex: 1, justifyContent: 'center', paddingVertical: 26 },
  heroTitle: { color: '#f5f0e9', fontSize: 72, lineHeight: 76, letterSpacing: -3.4, fontWeight: '800', marginTop: 22 },
  heroLead: { color: '#aaa7a2', fontSize: 16, lineHeight: 27, maxWidth: 490, marginTop: 22 },
  heroImageWrap: { width: 420, height: 500, backgroundColor: '#24201b', position: 'relative', overflow: 'hidden', borderRadius: 24, borderWidth: 1, borderColor: '#ffffff20' },
  heroImage: { width: '100%', height: '100%' },
  imageCaption: { position: 'absolute', bottom: 14, left: 14, right: 14, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: '#11100fc9', color: '#ddd4c9', fontSize: 9, letterSpacing: 1, borderRadius: 10, overflow: 'hidden' },
  cta: { marginTop: 30, paddingVertical: 15, paddingHorizontal: 21, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#e9b880', borderRadius: 999, backgroundColor: '#e9b88012', flexDirection: 'row', alignItems: 'center', gap: 20 },
  ctaText: { color: '#f1c99f', fontSize: 10, letterSpacing: 1.5, fontWeight: '800' },
  section: { paddingBottom: 96 },
  sectionHeader: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 },
  sectionTitle: { color: '#f5f0e9', fontSize: 36, letterSpacing: -1, fontWeight: '750' },
  sectionHint: { color: '#8f8983', fontSize: 10, letterSpacing: 1.1 },
  albumGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 18 },
  albumCard: { borderWidth: 1, borderColor: '#ffffff12', borderTopWidth: 2, backgroundColor: '#171819', padding: 14, borderRadius: 18 },
  cover: { width: '100%', aspectRatio: 1, backgroundColor: '#27231f', borderRadius: 11 },
  cardMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 9 },
  cardYear: { color: '#99918a', fontSize: 10, letterSpacing: 1.2, fontWeight: '700' },
  cardType: { color: '#aaa29b', fontSize: 8, letterSpacing: 0.9 },
  cardTitle: { color: '#f5f0e9', fontSize: 18, fontWeight: '700', letterSpacing: -0.3, marginBottom: 9 },
  cardCopy: { color: '#a7a09a', fontSize: 11, lineHeight: 18, minHeight: 58 },
  cardAction: { fontSize: 9, letterSpacing: 1.2, fontWeight: '800', marginTop: 17 },
  footer: { paddingVertical: 25, borderTopWidth: 1, borderTopColor: '#ffffff17', flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  footerText: { color: '#79736d', fontSize: 10, lineHeight: 16 },
  albumTop: { flexDirection: 'row', gap: 56, paddingTop: 48, paddingBottom: 58, alignItems: 'center' },
  detailCover: { width: 350, aspectRatio: 1, backgroundColor: '#2a2523', borderRadius: 20, borderWidth: 1, borderColor: '#ffffff20' },
  detailCopy: { flex: 1 },
  back: { fontSize: 10, letterSpacing: 1.2, fontWeight: '800', marginBottom: 36, alignSelf: 'flex-start', paddingVertical: 9, paddingHorizontal: 13, borderRadius: 999, backgroundColor: '#ffffff0b' },
  albumTitle: { fontSize: 52, lineHeight: 58, letterSpacing: -1.8, fontWeight: '800', marginTop: 14 },
  albumSummary: { fontSize: 15, lineHeight: 25, marginTop: 19, maxWidth: 570 },
  albumFacts: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginTop: 28 },
  albumFact: { paddingVertical: 9, paddingHorizontal: 13, borderWidth: 1, borderColor: '#ffffff20', borderRadius: 999, backgroundColor: '#ffffff08' },
  albumFactText: { fontSize: 8, letterSpacing: 1, fontWeight: '800' },
  detailSections: { flexDirection: 'row', alignItems: 'flex-start', gap: 40, paddingBottom: 80 },
  factsColumn: { flex: 1 },
  trackColumn: { flex: 1.18 },
  detailHeading: { fontSize: 25, letterSpacing: -0.5, fontWeight: '750', marginBottom: 16 },
  detailSubheading: { fontSize: 9, letterSpacing: 1.3, marginTop: -8, marginBottom: 20 },
  trackSectionTitle: { fontSize: 10, letterSpacing: 1.3, fontWeight: '800', paddingTop: 18, paddingBottom: 8 },
  factCard: { padding: 19, borderLeftWidth: 2, borderWidth: 1, borderColor: '#ffffff10', borderRadius: 14, marginBottom: 12, backgroundColor: '#ffffff08' },
  factTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  factCopy: { fontSize: 11, lineHeight: 19 },
  trackList: { borderTopWidth: 1, borderTopColor: '#ffffff24' },
  trackRow: { minHeight: 48, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: '#ffffff19', flexDirection: 'row', alignItems: 'center', gap: 12 },
  trackNumber: { width: 24, fontSize: 9, fontVariant: ['tabular-nums'], fontWeight: '700' },
  trackName: { flex: 1, fontSize: 12, fontWeight: '600' },
  trackFeature: { fontSize: 9, textAlign: 'right', maxWidth: 180 },
  trackNote: { fontSize: 10, lineHeight: 17, paddingTop: 2, paddingBottom: 8 },
});

function Header({ onHome, accent, isDetail }) {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.header}>
      <Pressable
        onPress={onHome}
        accessibilityRole="button"
        accessibilityLabel="Go to home"
        style={({ hovered, pressed }) => (hovered || pressed ? { opacity: 0.78 } : null)}
      >
        <Text style={styles.wordmark}>FLACKO <Text style={{ color: accent }}>ARCHIVE</Text></Text>
      </Pressable>
      {width > 480 && <Text style={styles.nav}>{isDetail ? 'THE ALBUMS / THE DETAILS' : 'A$AP ROCKY · ALBUM GUIDE'}</Text>}
    </View>
  );
}

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>AN UNOFFICIAL FAN-MADE ALBUM GUIDE</Text>
      <Text style={[styles.footerText, { textAlign: 'right', flex: 1 }]}>
        Images: Wikimedia Commons · Cover Art Archive
      </Text>
    </View>
  );
}

function HomeScreen({ width, onSelect, scrollRef }) {
  const isSmall = width < 760;
  const isNarrow = width < 480;
  const contentWidth = Math.min(width, 1200) - 64;
  const cardWidth = width < 520
    ? contentWidth
    : width < 980
      ? (contentWidth - 18) / 2
      : (contentWidth - 36) / 3;
  const [albumsOffset, setAlbumsOffset] = useState(0);

  return (
    <View>
      <View style={[styles.hero, isSmall && { flexDirection: 'column', alignItems: 'stretch', gap: 25, paddingTop: 36, paddingBottom: 52 }]}>
        <View style={styles.heroCopy}>
          <Text style={[styles.eyebrow, { color: '#d9a66f' }]}>HARLEM-BORN · WORLDWIDE SOUND</Text>
          <Text style={[styles.heroTitle, isSmall && { fontSize: 48, lineHeight: 53 }]}>
            The world of{'\n'}A$AP Rocky.
          </Text>
          <Text style={styles.heroLead}>
            Five eras. Five distinct moods. Step inside the albums that made Lord Flacko one of hip-hop’s most fearless shape-shifters.
          </Text>
          <Pressable
            onPress={() => scrollRef.current?.scrollTo({ y: albumsOffset, animated: true })}
            style={({ hovered, pressed }) => [
              styles.cta,
              (hovered || pressed) && { backgroundColor: '#e9b880', transform: [{ translateY: -2 }] },
            ]}
            accessibilityRole="button"
          >
            {({ hovered, pressed }) => (
              <>
                <Text style={[styles.ctaText, (hovered || pressed) && { color: '#171310' }]}>EXPLORE THE ALBUMS</Text>
                <Text style={[styles.ctaText, { fontSize: 18 }, (hovered || pressed) && { color: '#171310' }]}>↓</Text>
              </>
            )}
          </Pressable>
        </View>
        <View style={[styles.heroImageWrap, isSmall && { width: '100%', height: Math.min(width * 0.9, 460) }]}>
          <Image
            source={rockyPortrait}
            style={styles.heroImage}
            resizeMode="cover"
            accessibilityLabel="A$AP Rocky at the 2025 Cannes Film Festival"
          />
          <Text style={styles.imageCaption}>A$AP ROCKY · CANNES, 2025 · WIKIMEDIA COMMONS</Text>
        </View>
      </View>

      <View style={styles.section} nativeID="albums" onLayout={(event) => setAlbumsOffset(event.nativeEvent.layout.y)}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.eyebrow, { color: '#8c8176', marginBottom: 10 }]}>PICK YOUR ERA</Text>
            <Text style={styles.sectionTitle}>The album files</Text>
          </View>
          {!isNarrow && <Text style={styles.sectionHint}>SELECT AN ALBUM TO OPEN THE FILE ↗</Text>}
        </View>
        <View style={styles.albumGrid}>
          {albums.map((album) => (
            <Pressable
              key={album.id}
              onPress={() => onSelect(album)}
              style={({ hovered, pressed }) => [
                styles.albumCard,
                { width: cardWidth, borderTopColor: album.accent },
                (hovered || pressed) && { backgroundColor: '#222426', borderColor: `${album.accent}88`, transform: [{ translateY: -3 }] },
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Open ${album.shortTitle}, ${album.year}`}
            >
              <Image source={album.cover} style={styles.cover} resizeMode="cover" />
              <View style={styles.cardMeta}>
                <Text style={styles.cardYear}>{album.year}</Text>
                <Text style={styles.cardType}>{album.type}</Text>
              </View>
              <Text style={styles.cardTitle}>{album.shortTitle}</Text>
              <Text style={styles.cardCopy}>{album.summary}</Text>
              <Text style={[styles.cardAction, { color: album.accent }]}>OPEN ALBUM FILE ↗</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <Footer />
    </View>
  );
}

function AlbumScreen({ album, width, onHome }) {
  const [expandedTrack, setExpandedTrack] = useState(null);
  const isSmall = width < 760;
  const isNarrow = width < 520;
  const renderTracks = (tracks, section, numberOffset = 0) => tracks.map((track, index) => {
    const trackKey = `${section}-${index}`;
    const isExpanded = expandedTrack === trackKey;

    return (
      <View key={`${track.title}-${index}`} style={[styles.trackRow, { borderBottomColor: '#ffffff19', flexWrap: 'wrap' }]}>
        <Pressable
          onPress={() => track.note && setExpandedTrack(isExpanded ? null : trackKey)}
          disabled={!track.note}
          accessibilityRole={track.note ? 'button' : undefined}
          accessibilityLabel={track.note ? `${track.title}, show track fact` : track.title}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%', minHeight: 22 }}
        >
          <Text style={[styles.trackNumber, { color: album.accent }]}>{String(index + numberOffset + 1).padStart(2, '0')}</Text>
          <Text style={[styles.trackName, { color: album.text, textDecorationLine: track.note ? 'underline' : 'none', textDecorationColor: `${album.accent}88` }]}>{track.title}</Text>
          {track.feature && <Text style={[styles.trackFeature, { color: album.muted }]}>{track.feature}</Text>}
          {track.note && <Text style={{ color: album.accent, fontSize: 11 }}>{isExpanded ? '−' : '+'}</Text>}
        </Pressable>
        {isExpanded && (
          <Text style={[styles.trackNote, { color: album.muted, paddingLeft: 36, width: '100%' }]}>{track.note}</Text>
        )}
      </View>
    );
  });

  return (
    <View>
      <View style={[styles.albumTop, isSmall && { flexDirection: 'column', alignItems: 'stretch', gap: 24, paddingTop: 30, paddingBottom: 38 }]}>
        <Image source={album.cover} style={[styles.detailCover, isSmall && { width: isNarrow ? '100%' : 360, alignSelf: 'center' }]} resizeMode="cover" accessibilityLabel={`${album.shortTitle} album cover`} />
        <View style={styles.detailCopy}>
          <Pressable
            onPress={onHome}
            accessibilityRole="button"
            style={({ hovered, pressed }) => [
              styles.back,
              (hovered || pressed) && { opacity: 0.72, transform: [{ translateX: -3 }] },
            ]}
          >
            {({ hovered, pressed }) => (
              <Text style={[{ color: album.accent }, (hovered || pressed) && { textDecorationLine: 'underline' }]}>
                ←  ALL ALBUMS
              </Text>
            )}
          </Pressable>
          <Text style={[styles.eyebrow, { color: album.accent }]}>{album.type} · {album.year}</Text>
          <Text style={[styles.albumTitle, { color: album.text }, isSmall && { fontSize: 38, lineHeight: 44 }]}>{album.shortTitle}</Text>
          <Text style={[styles.albumSummary, { color: album.muted }]}>{album.summary}</Text>
          <View style={styles.albumFacts}>
            <View style={styles.albumFact}><Text style={[styles.albumFactText, { color: album.text }]}>{album.tracks.length} TRACKS</Text></View>
            <View style={styles.albumFact}><Text style={[styles.albumFactText, { color: album.text }]}>{album.year}</Text></View>
            <View style={styles.albumFact}><Text style={[styles.albumFactText, { color: album.text }]}>A$AP WORLDWIDE</Text></View>
          </View>
        </View>
      </View>

      <View style={[styles.detailSections, isSmall && { flexDirection: 'column' }]}>
        <View style={[styles.factsColumn, isSmall && { width: '100%' }]}>
          <Text style={[styles.detailHeading, { color: album.text }]}>Behind the album</Text>
          <Text style={[styles.detailSubheading, { color: album.muted }]}>THREE THINGS WORTH KNOWING</Text>
          {album.facts.map(([title, copy]) => (
            <View key={title} style={[styles.factCard, { borderLeftColor: album.accent }]}>
              <Text style={[styles.factTitle, { color: album.text }]}>{title}</Text>
              <Text style={[styles.factCopy, { color: album.muted }]}>{copy}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.trackColumn, isSmall && { width: '100%' }]}>
          <Text style={[styles.detailHeading, { color: album.text }]}>The tracklist</Text>
          <Text style={[styles.detailSubheading, { color: album.muted }]}>TAP A HIGHLIGHT FOR A QUICK FACT</Text>
          <View style={[styles.trackList, { borderTopColor: `${album.accent}66` }]}>
            {album.deluxeTracks && (
              <Text style={[styles.trackSectionTitle, { color: album.muted }]}>STANDARD EDITION</Text>
            )}
            {renderTracks(album.tracks, 'standard')}
            {album.deluxeTracks && (
              <>
                <Text style={[styles.trackSectionTitle, { color: album.accent }]}>DELUXE EDITION · BONUS TRACKS</Text>
                {renderTracks(album.deluxeTracks, 'deluxe', album.tracks.length)}
              </>
            )}
          </View>
        </View>
      </View>
      <Footer />
    </View>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const [selectedAlbum, setSelectedAlbum] = useState(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
    return albums.find((album) => `#${album.id}` === window.location.hash) || null;
  });
  const scrollRef = useRef(null);
  const activeAccent = selectedAlbum?.accent || '#d9a66f';

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return undefined;

    const syncWithBrowserHistory = () => {
      const album = albums.find((item) => `#${item.id}` === window.location.hash) || null;
      setSelectedAlbum(album);
      scrollRef.current?.scrollTo({ y: 0, animated: false });
    };

    window.addEventListener('popstate', syncWithBrowserHistory);
    return () => window.removeEventListener('popstate', syncWithBrowserHistory);
  }, []);

  const goHome = () => {
    if (selectedAlbum && Platform.OS === 'web' && typeof window !== 'undefined') {
      window.history.pushState({ albumId: null }, '', `${window.location.pathname}${window.location.search}`);
    }
    setSelectedAlbum(null);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  const openAlbum = (album) => {
    if (selectedAlbum?.id === album.id) return;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.history.pushState({ albumId: album.id }, '', `#${album.id}`);
    }
    setSelectedAlbum(album);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <View style={[styles.page, selectedAlbum && { backgroundColor: selectedAlbum.background }]}>
      <StatusBar style="light" />
      <Header onHome={goHome} accent={activeAccent} isDetail={Boolean(selectedAlbum)} />
      <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll}>
        <View style={styles.shell}>
          {selectedAlbum ? (
            <AlbumScreen key={selectedAlbum.id} album={selectedAlbum} width={width} onHome={goHome} />
          ) : (
            <HomeScreen width={width} onSelect={openAlbum} scrollRef={scrollRef} />
          )}
        </View>
      </ScrollView>
    </View>
  );
}
