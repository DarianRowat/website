//import DecryptedText from "../components/DecryptedText";
import TextType from "../components/TextType";
import LogoLoop from "../components/LogoLoop";
import {
  SiReact, SiVite, SiTailwindcss, SiNodedotjs, SiJavascript, SiPython,
  SiDocker, SiGit, SiMysql, SiC, SiArduino,
  SiRaspberrypi, SiMqtt, SiAutodesk
} from "react-icons/si";
import { GiBeehive, GiCircuitry, GiHockey, GiHoneycomb } from "react-icons/gi";
import { CgBee, } from "react-icons/cg";
import { FaMicrochip } from "react-icons/fa6";
import { TbCircuitDiode, TbCircuitResistor } from "react-icons/tb";
import { FaNetworkWired, FaCanadianMapleLeaf, FaLinux, FaWindows } from "react-icons/fa";
import { MdEngineering } from "react-icons/md";


const toolLogos = [
  { node: <FaLinux />, title: "Linux", href: "https://www.linux.org" },
  { node: <FaWindows />, title: "Windows", href: "https://www.microsoft.com/windows" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiVite />, title: "Vite", href: "https://vitejs.dev" },
  //{ node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  //{ node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com" },
  { node: <SiC />, title: "C", href: "https://cppreference.com/w/c.html" },
  { node: <SiArduino />, title: "Arduino", href: "https://www.arduino.cc" },
  { node: <SiRaspberrypi />, title: "Raspberry Pi", href: "https://www.raspberrypi.com" },
  { node: <SiMqtt />, title: "MQTT", href: "https://mqtt.org" },
  { node: <GiCircuitry />, title: "Circuitry" },
  { node: <SiAutodesk />, title: "Autodesk Fusion 360", href: "https://www.autodesk.com/products/fusion-360/overview" },
  { node: <GiBeehive />, title: "Beehive" },
  { node: <CgBee />, title: "Bee" },
  { node: <GiHoneycomb />, title: "Honeycomb" },
  { node: <FaMicrochip />, title: "Microchip" },
  { node: <TbCircuitDiode />, title: "Diode" },
  { node: <TbCircuitResistor />, title: "Resistor"},
  { node: <FaNetworkWired />, title: "Networking" },
  { node: <FaCanadianMapleLeaf />, title: "Canada baby" },
  { node: <GiHockey />, title: "Ice Hockey" },
  { node: <MdEngineering />, title: "Engineering", href: "https://www.apegs.ca/" },

];


export default function Home() {
  return (
    <section className="px-3 py-4 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-white/10 bg-black/60 p-4 shadow-xl backdrop-blur sm:p-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:gap-6">
          {/* Me */}
          <img
            src="/assets/MeBC.png"
            alt="Me at Kootenay National Park"
            className="w-36 sm:w-48 lg:w-56 shrink-0 rounded-xl border-1 border-white/20 shadow-lg"
          />
          {/* Intro Section */}
          <div className="min-w-0 text-center md:text-left">
            <TextType text="Hello, I'm Darian. Welcome to my website!"
                    className="text-2xl sm:text-3xl font-bold tracking-tight"
                    encryptedClassName="text-2xl sm:text-3xl font-bold tracking-tight text-white/60"
                    loop={false}/>
            <p className="mt-3 sm:text-lg text-white/85">Here you can get to know me a little better.</p>

            <div className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              <a
                href="/about"
                className="rounded-xl border border-white/10 bg-black/20 p-4 transition hover:border-white/25 hover:bg-black/30"
              >
                <div className="text-sm font-semibold">About</div>
                <div className="mt-1 text-sm text-white/75">
                  BSE in Computer Engineering with Software Engineering and Digital Systems focuses at University of Saskatchewan.
                </div>
                <div className="mt-1 text-sm text-white/75">
                  Graduated June 2026.
                </div>
              </a>

              <a
                href="/contact"
                className="rounded-xl border border-white/10 bg-black/20 p-4 transition hover:border-white/25 hover:bg-black/30"
              >
                <div className="text-sm font-semibold">Contact</div>
                <div className="mt-1 text-sm text-white/75">Come get in touch!</div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Logo loop (Tools) */}
      <div className="mt-4 sm:mt-8">
        <div className="rounded-2xl border border-white/10 bg-black/60 shadow-xl backdrop-blur">
          <div className="relative h-24 sm:h-[140px] overflow-hidden px-3 sm:px-6 flex items-center">
            <LogoLoop
              logos={toolLogos}
              speed={50}
              direction="left"
              logoHeight={44}
              gap={56}
              hoverSpeed={0}
              scaleOnHover
              fadeOut="true"
              fadeOutWidth={100}
              fadeOutColor="rgba(0,0,0,0)"
              ariaLabel="Tools and technologies"
            />
          </div>
        </div>
      </div>


      {/* Info Section */}
      <div className="mt-4 sm:mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-black/60 p-5 backdrop-blur">
          <div className="text-sm font-semibold">Focuses</div>
          <p className="mt-2 text-sm text-white/75">
            Big fan of embedded systems, hardware/software testing, and telecommunications.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/60 p-5 backdrop-blur">
          <div className="text-sm font-semibold">Current</div>
          <p className="mt-2 text-sm text-white/75">
          I recently completed my final semester at the University of Saskatchewan. At the moment I am working as a beekeeper at Cornucopia Honey Ltd. located in Langham, Saskatchewan, where I have been working for 10 years.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/60 p-5 backdrop-blur">
          <div className="text-sm font-semibold">Tools I Use</div>

          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/75">
            <li>C, SystemVerilog, Python, Bash, JS, other languages...</li>
            <li>UVM</li>
            <li>Word, PowerPoint, Excel, etc.</li>
            <li>React / Node</li>
            <li>Autodesk Fusion 360</li>
            <li>Bambu Studio</li>
            <li>KiCad</li>
            <li>Raspberry Pi, Arduino</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
