import './blog.css';
import type {Metadata} from 'next';
import Script from 'next/script';
import './globals.css';
import {Header,Footer} from './components/Chrome';
import {JsonLd} from './seo';
import {siteUrl,email,phone} from './data';
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:'Honey Packaging Manufacturer in China | Gracepack',template:'%s | Gracepack'},description:'Gracepack is a honey packaging manufacturer in Ningbo, China, producing PET bottles and plastic closures, plus coordinated glass jars for wholesale buyers.',icons:{icon:'/assets/logo/favicon.png'},verification:{google:'WhAEqzRhzptVHpU-tovb_keck1QKlTq4NPHslyclHbg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-US"><body><Script src="https://www.googletagmanager.com/gtag/js?id=G-EJKTDEZXGQ" strategy="afterInteractive"/><Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EJKTDEZXGQ');`}</Script><Header/><main id="main">{children}</main><Footer/><JsonLd data={{'@context':'https://schema.org','@type':'Organization','@id':siteUrl+'/#organization',name:'Gracepack Honey Packaging',url:siteUrl,logo:siteUrl+'/assets/logo/logo.png',email,telephone:phone,address:{'@type':'PostalAddress',streetAddress:'No.435, Beiyuan Road, Green Industrial Park, Chongshou Town',addressLocality:'Cixi County, Ningbo City',addressRegion:'Zhejiang Province',addressCountry:'CN'},sameAs:['https://egracepack.com/']}}/></body></html>;}
