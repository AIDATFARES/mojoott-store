'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;

/** Accessible segmented control (radiogroup, arrow keys move the choice). */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices) {
  useEffect(() => {
    if (!enabled) return;
    const d = Number(new URLSearchParams(window.location.search).get('devices'));
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    window.history.replaceState(null, '', url);
  }, [enabled, devices]);
}

const planTitle = { 3: 'Quarterly', 6: 'Half-year', 12: 'Annual' };

function PlanCard({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);
  const perks = [
    '50,000+ live channels',
    '200,000+ VOD movies & series',
    '4K & Full HD quality',
    'EPG programme guide',
    `${screensLabel(devices)} at the same time`,
    'Firestick, Smart TV, MAG, phone & PC',
    'Free trial on request',
    '5-day refund window',
    '24/7 WhatsApp support',
  ];

  return (
    <article className={`mj-plan${highlighted ? ' mj-plan--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      <header className="mj-plan__head">
        <p className="mj-plan__kind">{planTitle[duration.months] || 'Plan'}</p>
        <H className="mj-plan__name">{duration.label}</H>
        {badge && <span className="mj-plan__badge">{badge}</span>}
      </header>
      <div className="mj-plan__money">
        <div className="mj-plan__price">
          <span className="mj-plan__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="mj-plan__was">{formatMoney(discount.compareAt)}</s>}
        </div>
        {perMonth && <p className="mj-plan__pm">{perMonth} per month · one payment</p>}
        <div className="mj-plan__tags">
          {discount && <span className="tag tag--warm">10% off, save {formatMoney(discount.saved)}</span>}
          {!discount && saving && <span className="tag">{saving.pct}% less per month than {saving.baseMonths} months</span>}
          {!discount && !saving && <span className="tag">Lowest upfront cost</span>}
        </div>
      </div>
      <ul className="mj-plan__perks">
        {perks.map((p) => (
          <li key={p}><Icon name="check" /> {p}</li>
        ))}
      </ul>
      <div className="mj-plan__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Order {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="mj-plan__order">
          Use the order form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** Three plan cards side by side, with a 1/2/3 screens switch above them. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  return (
    <div className="mj-pricing">
      <div className="mj-pricing__switch">
        <span className="mj-pricing__label"><Icon name="screens" /> Prices for how many screens?</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={setDevices}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className="mj-plans">
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
    </div>
  );
}
