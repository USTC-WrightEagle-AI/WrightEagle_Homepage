import Roster from "./Roster";
import type { Individual } from "./Roster";
import MasterIcon from "@material-symbols/svg-400/rounded/school.svg?react";
import MembersIcon from "@material-symbols/svg-400/rounded/groups_2.svg?react";
import InternsIcon from "@material-symbols/svg-400/rounded/local_florist.svg?react";
import Picture from "./Picture";
import TeamPhoto from "./assets/team-2027.jpg?format=avif;webp;jpg&as=picture";

export default function Team() {
  const instructors: Individual[] = [
    {
      name: "Jianmin Ji",
      title: "Principal Investigator (PI)",
      email: "amlhbm1pbkB1c3RjLmVkdS5jbg==",
      homepage: "http://staff.ustc.edu.cn/~jianmin/cv.html",
    },
    {
      name: "Xiaoping Chen",
      title: "Advisor",
      email: "eHBjaGVuQHVzdGMuZWR1LmNu",
      homepage: "https://cs.ustc.edu.cn/2020/0828/c23235a460075/page.htm",
    },
  ];
  const members: Individual[] = [
    {
      name: "Runfeng Lin",
      title: "Team Leader & Contact Person",
      email: "bHJmMjA1NDE5NzgyMEBtYWlsLnVzdGMuZWR1LmNu",
    },
    {
      name: "Jiahao Li",
      email: "bGpoMDFAbWFpbC51c3RjLmVkdS5jbg==",
      title: "Member",
    },
    {
      name: "Ziyang Feng",
      email: "Znp5NjE3QG1haWwudXN0Yy5lZHUuY24=",
      title: "Member",
    },
    {
      name: "Zenghuan Zhu",
      email: "dHlsZXJ6aEBtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
    {
      name: "Weishuo Sun",
      email: "c3Vud2Vpc2h1b0BtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
    {
      name: "Yu'ang Xie",
      email: "eGlleXVhbmdAbWFpbC51c3RjLmVkdS5jbg==",
      title: "Member",
    },
    {
      name: "Guohua Zhao",
      email: "emdoMTAxNkBtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
    {
      name: "Zhiyong Pan",
      email: "cHp5LmhlbmFuQG1haWwudXN0Yy5lZHUuY24=",
      title: "Member",
    },
    {
      name: "Chengtian Hong",
      email: "Y2hlbmd0aWFuaG9uZ0BtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
    {
      name: "Zitian Wang",
      email: "enQwMzEzQG1haWwudXN0Yy5lZHUuY24=",
      title: "Member",
    },
    {
      name: "Changzheng Xu",
      email: "eGNyekBtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
    {
      name: "Junjie Zhao",
      email: "emoyMzRAbWFpbC51c3RjLmVkdS5jbg==",
      title: "Member",
    },
    {
      name: "Jiaxuan Lin",
      email: "a2VkYWxqeEBtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
    {
      name: "Haohan Geng",
      email: "Z2hoM0BtYWlsLnVzdGMuZWR1LmNu",
      title: "Member",
    },
  ];
  const interns: Individual[] = [
    {
      name: "Xuanze Zack Yang",
      email: "emFjay55YW5nMTIzQGdtYWlsLmNvbQ==",
      school: "Shanghai American School - Pudong",
    },
    {
      name: "Linge Li",
      email: "bGluZ2VsaTQyMEBnbWFpbC5jb20=",
      school: "Shanghai Pinghe School",
    },
  ];
  return (
    <>
      <Roster
        individuals={instructors}
        title="Instructors"
        icon={<MasterIcon className="size-8" />}
      />
      <figure className="px-6 pt-6 pb-8">
        <Picture
          picture={TeamPhoto}
          className="block w-full overflow-hidden rounded-lg [&_img]:h-auto [&_img]:w-full"
          alt="WrightEagle.AI team members standing with the Shihe R1 Pro robot in the laboratory"
        />
        <figcaption className="mt-3 text-center text-sm text-secondary">
          WrightEagle.AI 2027 team members with the Shihe R1 Pro.
        </figcaption>
      </figure>
      <Roster
        individuals={members}
        title="Members"
        icon={<MembersIcon className="size-8" />}
      />
      <Roster
        individuals={interns}
        title="Interns"
        icon={<InternsIcon className="size-8" />}
      />
    </>
  );
}
