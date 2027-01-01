import sharp from 'sharp';
import { jsPDF } from 'jspdf';
import { products } from '../data/products.js';
import { siteConfig } from '../lib/site.js';
import { mkdirSync, existsSync } from 'node:fs';

// Only resize the shared header, footer and tab logo.
await sharp('public/images/logo.png').resize(192, 192, {fit: 'inside', withoutEnlargement: true})
  .webp({quality: 90}).toFile('public/images/brand.webp');

mkdirSync('public/catalogs', {recursive:true});
for (const item of products) {
  if (item.image && !existsSync('public'+item.image)) throw Error(item.image);
  const view = "public" + item.preview;
  if (!existsSync(view)) throw Error(`Missing product illustration: ${view}`);
  const doc = new jsPDF();
  doc.setFillColor('#122339').rect(0,0,210,42,'F');
  doc.setFont('helvetica','bold').setFontSize(19).setTextColor('#ffffff').text('TECHONE HEATERS',18,25);
  doc.setFontSize(11).setTextColor('#ce480c').text('PRODUCT OVERVIEW  /  '+item.category.toUpperCase(),18,62);
  doc.setFontSize(22).setTextColor('#122339').text(item.name,18,80);
  doc.setFont('helvetica','normal').setFontSize(12).text(item.description,18,96,{maxWidth:170,lineHeightFactor:1.6});
  doc.setFont('helvetica','bold').text(item.catalogue ? 'Details to include in your enquiry' : 'Features',18,143);
  doc.setFont('helvetica','normal');
  item.features.forEach((feature,i)=>doc.text('-  '+feature,18,155+i*10));
  doc.setFont('helvetica','bold').text('Request a quotation',18,205);
  doc.setFont('helvetica','normal').text('Please share the application, dimensions, operating conditions and quantity. Confirm ratings and compatibility with our team before ordering.',18,217,{maxWidth:170,lineHeightFactor:1.6});
  const {email,primary,address}=siteConfig.contact;
  doc.setFontSize(11).text(primary+'   /   '+email,18,253).text(address,18,264,{maxWidth:170});
  doc.save('public/catalogs/'+item.id+'.pdf');
}
