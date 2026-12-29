const p=(id,name,origin,sub,desc)=>({id,name,origin,sub,desc,type:id.startsWith('es-')?'Minuman':'Makanan',image:`/menu/${id}.webp`});
export default [
 p('gado-gado','Gado-Gado','Betawi','Sayuran dan saus kacang','Sajian sayuran dengan saus kacang khas Betawi.'),
 p('rujak-cingur','Rujak Cingur','Surabaya','Hidangan tradisional Jawa Timur','Rujak cingur, sajian asal Surabaya.'),
 p('tahu-tek','Tahu Tek','Surabaya','Jajanan kaki lima Surabaya','Tahu tek dengan suasana jajanan jalanan Surabaya.'),
 p('marmie','Marmie','Surabaya, Sidoarjo, dan Madura','Disajikan bersama saus cocolan','Marmie dari Surabaya, Sidoarjo, dan Madura.'),
 p('marsus','Marsus','Gresik dan Madura','Dari pesisir Jawa Timur','Marsus dari Gresik dan Madura.'),
 p('es-capucino-cincau','Es Cappuccino Cincau',null,'Kopi krim, cincau hitam, es','Cappuccino dingin dengan cincau hitam.'),
 p('es-cincau-susu','Es Cincau Susu',null,'Susu, cincau hitam, es','Cincau hitam dengan susu dan es.'),
 p('es-cincau','Es Cincau',null,'Cincau hitam yang menyegarkan','Minuman dingin dengan cincau hitam.'),
 p('es-jeruk','Es Jeruk',null,'Jeruk segar dan es','Minuman jeruk dingin.'),
 p('es-teh','Es Teh',null,'Teh dingin','Es teh, teman makan sehari-hari.'),
];
