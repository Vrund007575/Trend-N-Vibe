import fs from 'fs';

const queries = {
  cargo_pants_men: 'men cargo pants streetwear',
  oversized_tee_men: 'men oversized t-shirt black',
  bomber_jacket_men: 'men bomber jacket street style',
  crop_hoodie_women: 'women crop hoodie streetwear',
  joggers_men: 'men joggers pants street style',
  graphic_tee_men: 'men graphic t-shirt streetwear',
  puffer_vest: 'streetwear puffer vest',
  denim_jacket_men: 'men raw denim jacket',
  ribbed_set_women: 'women ribbed matching set',
  cargo_shorts_men: 'men cargo shorts style',
  art_tee_graphic: 'artists graphic t-shirt',
  twill_shirt_men: 'men twill shirt casual',
  denim_jeans_mens: 'men dark wash jeans slim',
  polo_shirt_men: 'men polo shirt luxury',
  hoodie_men: 'men black hoodie streetwear',
  track_pants_men: 'men track pants street style',
  overshirt_men: 'men overshirt jacket layered',
  volt_tee_shirt: 'men bright green t-shirt streetwear',
  chinos_men: 'men chino pants slim fit',
  pattern_shirt_men: 'men patterned shirt casual',
  slip_dress_velvet: 'women velvet slip dress',
  blouse_women: 'women elegant summer blouse',
  midi_skirt_women: 'women midi skirt fashion',
  knit_sweater_women: 'women cozy knit sweater',
  trench_coat_women: 'women elegant trench coat',
  wide_leg_pants_women: 'women wide leg trousers',
  wrap_top_women: 'women wrap top clothing',
  nautical_sweater_women: 'women striped sweater fashion',
  romper_women: 'women summer romper outfit',
  blazer_women: 'women tailored blazer fashion',
  denim_dress_women: 'women denim dress fashion',
  category_men: 'men streetwear urban fashion',
  category_women: 'women street fashion style',
  category_hoodies: 'unisex hoodie street style',
  category_collab: 'streetwear outfit collection group'
};

async function getPhoto(query) {
  try {
    const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=5`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    if (!res.ok) {
      console.error(`Failed to fetch for ${query}: ${res.statusText}`);
      return null;
    }
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      // Pick the first result that is portrait-oriented or has good style
      const photos = data.results.map(p => ({
        id: p.id,
        url: p.urls.raw,
        description: p.alt_description || p.description || query
      }));
      return photos;
    }
  } catch (err) {
    console.error(`Error fetching for ${query}:`, err);
  }
  return null;
}

async function run() {
  const results = {};
  for (const [key, query] of Object.entries(queries)) {
    console.log(`Fetching photo for ${key} (${query})...`);
    const photos = await getPhoto(query);
    if (photos && photos.length > 0) {
      results[key] = photos;
    }
    // Sleep dynamic to avoid rate limiting
    await new Promise(r => setTimeout(r, 600));
  }
  fs.writeFileSync('unsplash_photos.json', JSON.stringify(results, null, 2));
  console.log('Finished! Results written to unsplash_photos.json');
}

run();
