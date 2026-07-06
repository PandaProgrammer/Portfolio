// TEMPORARY DEV PAGE — remove after album covers are assigned
// Visit /dev-image-ref to see all available source images

const ALL_IMAGES = [
  '026b51af82158b9754033ca55e88c17d.jpg',
  '02f16387bf5f8a877ba4a1b9eb66316b.jpg',
  '05e6b70d65b77c68c9521601b9178d99.jpg',
  '07d71342ab06aeb325c92dcfd9096f93.jpg',
  '08b6211b0d18f760e69a631fff82cbb6.jpg',
  '0d0f889cf582e63b52e6727510270bf0.jpg',
  '19ef8f2586316a72310191db6d2c3248.jpg',
  '1a468ada8c7f53e5865d63b6d84a9e52.jpg',
  '20945dab9d80a94b35a4dd8aa2dcb9c7.jpg',
  '4197ec956311a4a1a290108f2236a567.jpg',
  '4f35f014611c6f64428dde0b5337e9f0.jpg',
  '56c4eb7e6e21286c9b03b95c7fea9fbd.jpg',
  '648cff91b666fa40be2b63d4d76dd15d.jpg',
  '6cebcbc11e0aad415aa43ef29bc79fbb.jpg',
  '75f60ca924493832699f3564f0996167.jpg',
  '78df1acf1a39a9eac3f0c95d5d7e6e3f.jpg',
  '79abcacf00b592dd02cf380c2562f42e.jpg',
  '7b74f446db8f12f2a3c5d91f0088b6be.jpg',
  '89a528abd45b7ee0a567cf984df5ee2a.jpg',
  '8a07f383209dd5fe483c0cd03ef5fd02.jpg',
  '8d1fcd38aebc25afe203eb7d42510e3c.jpg',
  '8db218614b686c6b0cb254a055c35c11.jpg',
  '92d3bd4deba1c477f75f81b8fa2a4353.jpg',
  '93bd43d304f08984ec410ecb41445453.jpg',
  '9cd18c80fe4da70d3cdc45ac4e6a1953.jpg',
  '9f19e6ceec832544d65e57c7d37ccd9b.jpg',
  'aa614a71e3e90f73f4c423d3ad8bf770.jpg',
  'ac0d2a4906fd64f7f4ed0af7fd42d406.jpg',
  'b45ec6da87542c91bfcb3a5d134ec2e8.jpg',
  'bba4933ca238df819c1a9b962faaf173.jpg',
  'bde2f0886730066fa9576401c4f8c895.jpg',
  'bdfa670643e483374e1e88f98c4e304d.jpg',
  'c94373524d174753ccc6d68b5dc9056c.jpg',
  'd714b97ab7e67ec520e43e2573220faf.jpg',
  'd9135e3c5759ac6edac3b6d9c2dc20c8.jpg',
  'e1cd7bc0d7a04f42fb38a325353cfd34.jpg',
  'e93f7a749e0025aa762f01459d487ad4.jpg',
  'ed476f845fb23705a5d73b412dacd756.jpg',
  'fa10cde3740051906e27f3b4ad76e890.jpg',
];

const ALBUMS = [
  'My Muse: My Kiddo Ash',
  'My Partner for Life, Kristyn',
  'The 4 legged kind of FUN!',
  'The World through My Lens',
  '6 Months... Jack-Jack Style!',
  'The Pups and Nana',
  'Headshots',
  'A Birthday Party for a little mermaid!',
  'Kelly, Jackie, and BB!',
];

export default function DevImageRef() {
  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', fontFamily: 'monospace' }}>
      <h1 style={{ color: '#8b2fc9', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
        🛠 Dev: Image Reference
      </h1>
      <p style={{ color: '#aaa', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
        Albums to assign covers to:
      </p>
      <ol style={{ color: '#c92fba', marginBottom: '2rem', fontSize: '0.85rem', paddingLeft: '1.5rem' }}>
        {ALBUMS.map((a) => <li key={a}>{a}</li>)}
      </ol>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
        {ALL_IMAGES.map((filename) => (
          <div key={filename} style={{ border: '1px solid #333', borderRadius: '8px', overflow: 'hidden' }}>
            <img
              src={`/assets/images/${filename}`}
              alt={filename}
              style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '0.5rem', background: '#111' }}>
              <p style={{ color: '#e0e0e0', fontSize: '0.7rem', wordBreak: 'break-all', margin: 0 }}>
                {filename}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
