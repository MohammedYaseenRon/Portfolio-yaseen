import { ArrowRight, Bot, CalendarDays, Check, FileText, MousePointer2, ShoppingBag } from "lucide-react";

function Cursor() {
  return <MousePointer2 className="demoCursor" fill="#171717" stroke="white" strokeWidth={1.5}/>;
}

function Headphones() {
  return (
    <svg viewBox="0 0 180 180" className="headphones">
      <defs>
        <linearGradient id="steel" x2="1" y2=".2">
          <stop stopColor="#454545"/><stop offset=".27" stopColor="#fff"/>
          <stop offset=".63" stopColor="#aaa"/><stop offset="1" stopColor="#555"/>
        </linearGradient>
        <linearGradient id="cushion" x2=".25" y2="1">
          <stop stopColor="#494949"/><stop offset=".45" stopColor="#242424"/><stop offset="1" stopColor="#080808"/>
        </linearGradient>
        <g id="ear">
          <rect x="23" y="87" width="36" height="70" rx="17" fill="url(#cushion)"/>
          <rect x="12" y="94" width="28" height="56" rx="14" fill="url(#steel)" stroke="#555"/>
          <rect x="14" y="97" width="23" height="50" rx="11" fill="url(#cushion)"/>
          <path d="M26 77v43" stroke="url(#steel)" strokeWidth="8" strokeLinecap="round"/>
          <circle cx="26" cy="119" r="6" fill="#262626" stroke="#888"/>
        </g>
      </defs>
      <path d="M24 105V80a66 66 0 0 1 132 0v25" fill="none" stroke="url(#steel)" strokeWidth="7"/>
      <path d="M24 81a66 66 0 0 1 132 0" fill="none" stroke="url(#cushion)" strokeWidth="14" strokeLinecap="round"/>
      <path d="M26 67a65 65 0 0 1 128 0" fill="none" stroke="#777" strokeWidth="2"/>
      <use href="#ear" transform="rotate(-19 26 89)"/>
      <use href="#ear" transform="translate(180 0) scale(-1 1) rotate(-19 26 89)"/>
    </svg>
  );
}

export function StoreDemo() {
  return (
    <div className="shopDemo mockSurface">
      <div className="shopHeader">
        <b>mono<span>.</span></b>
        <ShoppingBag/><i className="cartCount">1</i>
      </div>
      <div className="shopProduct">
        <div className="productArt"><Headphones/></div>
        <div className="productText">
          <strong>Studio One</strong>
          <span>Wireless headphones</span>
          <b>₹4,999</b>
          <div className="mockAction">
            Add to cart
            <div className="mockDone"><Check/>Added</div>
            <Cursor/>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppDemo() {
  return (
    <div className="appDemo">
      <div className="bookingPanel mockSurface">
        <CalendarDays/>
        <strong>Design consultation</strong>
        <span>Monday, 8 June</span>
        <div className="slots"><span>9:00</span><span>10:30</span><span>11:00</span></div>
        <div className="mockAction">
          Book appointment
          <div className="mockDone"><Check/>Booked</div>
          <Cursor/>
        </div>
      </div>
      <div className="bookingNotice mockSurface">
        <Check/><div><b>Calendar updated</b><span>8 June · 10:30 AM</span></div>
      </div>
    </div>
  );
}

export function AgentDemo() {
  return (
    <div className="invoiceDemo">
      <div className="invoice mockSurface">
        <FileText/>
        <strong>Invoice</strong>
        <b>Paper Co.</b>
        <span>INV-024</span>
        <hr/>
        <b>₹2,400</b>
        <i className="scan"/>
      </div>
      <div className="agentBridge"><Bot/><ArrowRight/></div>
      <div className="record mockSurface">
        <strong>Expense</strong>
        <b>Paper Co.</b>
        <span>INV-024</span>
        <b>₹2,400</b>
        <div className="reviewFlag"><Check/>For review</div>
      </div>
    </div>
  );
}
