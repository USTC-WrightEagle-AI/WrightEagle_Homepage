import SchoolIcon from "@material-symbols/svg-400/rounded/account_balance.svg?react";
import LocationIcon from "@material-symbols/svg-400/rounded/location_on.svg?react";
import USTC from "./assets/ustc.svg?react";
import WrightEagle from "./assets/wrighteagle.svg?react";
import { ProtectedEmail } from "./ProtectedMail";
import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer id="contact" className="bg-ustc text-white fill-white overflow-hidden scroll-mt-32">
      <div className="lg:w-5xl lg:mx-auto">
        <div className="p-4 relative z-0 md:flex md:justify-between md:items-center">
          <div className="md:grow z-20 relative flex flex-col gap-2">
            <div className="text-3xl">WrightEagle.AI</div>
            <address>
              <div className="flex items-center gap-2">
                <SchoolIcon className="size-6 shrink-0" />
                <span>
                  School of Artificial Intelligence and Data Science, USTC
                </span>
              </div>
              <div className="flex items-center gap-2">
                <LocationIcon className="size-6 shrink-0" />
                <span>
                  USTC (High-Tech Campus), No.100, Fuxing Rd., Hefei, Anhui,
                  China
                </span>
              </div>
            </address>
            <div className="mt-2">
              <p className="font-semibold">Runfeng Lin</p>
              <p className="text-sm text-white/80">Team Leader &amp; Contact Person</p>
              <ProtectedEmail
                mail="bHJmMjA1NDE5NzgyMEBtYWlsLnVzdGMuZWR1LmNu"
                className="mt-1 block break-all hover:underline underline-offset-4"
              />
            </div>
            <div>
              <SocialMedia />
              <ProtectedEmail
                mail="d3JpZ2h0ZWFnbGVhaUBnbWFpbC5jb20="
                className="block"
              />
            </div>
          </div>
          <USTC className="z-10 w-80 h-fit text-white/20 absolute top-0 right-0 -translate-y-6 translate-x-24 md:w-32 md:text-white md:translate-0 md:static" />
          <WrightEagle className="hidden fill-white w-32 h-fit md:block" />
        </div>
      </div>
    </footer>
  );
}
