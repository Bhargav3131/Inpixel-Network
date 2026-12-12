'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { META_PIXEL_ID, trackMetaEvent } from '../lib/metaPixel';

const PRODUCT_VIEW_CONFIG = {
  '/socialmedia': {
    content_name: 'Social Media Management',
    content_ids: ['socialmedia'],
    content_category: 'Social Media Management',
    content_type: 'product',
    priceKey: 'socialmedia',
    defaultValue: 999,
  },
  '/metaads': {
    content_name: 'Meta Ads Management',
    content_ids: ['metaads'],
    content_category: 'Meta Ads Management',
    content_type: 'product',
    priceKey: 'metaads',
    defaultValue: 2999,
  },
  '/quotation': {
    content_name: 'Inpixel Quotation Software',
    content_ids: ['quotation'],
    content_category: 'Quotation Software',
    content_type: 'product',
    priceKey: 'quotation',
    defaultValue: 499,
  },
  '/webdevelopment': {
    content_name: 'Website Development',
    content_ids: ['webdevelopment-starter', 'webdevelopment-pro'],
    content_category: 'Web Development',
    content_type: 'product_group',
    priceKey: 'webdevelopment-starter',
    defaultValue: 2999,
  },
  '/aivideos': {
    content_name: 'AI Videos Package',
    content_ids: ['aivideos'],
    content_category: 'AI Video Production',
    content_type: 'product',
    priceKey: 'aivideos',
    defaultValue: 999,
  },
  '/services': {
    content_name: 'Inpixel Services Catalog',
    content_category: 'Services',
    content_type: 'product_group',
  },
};

function getLiveValue(priceKey, defaultValue) {
  if (typeof window !== 'undefined' && priceKey && window.INPIXEL_PRICES?.[priceKey] !== undefined) {
    return Number((window.INPIXEL_PRICES[priceKey] / 100).toFixed(2));
  }
  return defaultValue;
}

export default function MetaPixel() {
  const pathname = usePathname();
  const isInitialMount = useRef(true);

  useEffect(() => {
    const normalizedPath = pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

    // Initial mount PageView is fired by the inline Pixel base script.
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else {
      trackMetaEvent('PageView');
    }

    const product = PRODUCT_VIEW_CONFIG[normalizedPath];
    if (product) {
      const payload = {
        content_name: product.content_name,
        content_category: product.content_category,
        content_type: product.content_type,
      };
      if (product.content_ids) {
        payload.content_ids = product.content_ids;
      }
      if (product.defaultValue !== undefined) {
        payload.value = getLiveValue(product.priceKey, product.defaultValue);
        payload.currency = 'INR';
      }
      trackMetaEvent('ViewContent', payload);
    }
  }, [pathname]);

  useEffect(() => {
    // Track any WhatsApp CTA clicks across the site as a Contact event.
    const handleDocumentClick = (e) => {
      const anchor = e.target?.closest?.('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
      if (!anchor) return;
      trackMetaEvent('Contact', {
        content_name: 'WhatsApp Chat',
        content_category: window.location.pathname || '/',
      });
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  return (
    <>
      <Script id="meta-pixel-base" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
