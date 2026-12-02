import Roster from "../../Roster";
import type { Individual } from "../../Roster";
import BoltIcon from "@material-symbols/svg-400/rounded/bolt.svg?react";
import MasterIcon from "@material-symbols/svg-400/rounded/school.svg?react";
import MembersIcon from "@material-symbols/svg-400/rounded/groups_2.svg?react";
import InternsIcon from "@material-symbols/svg-400/rounded/local_florist.svg?react";

export default function Team() {
  const instructors: Individual[] = [
    {
      name: "Jianmin Ji",
      title: "Instructor",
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
      name: "Yu'ang Xie",
      title: "Leader",
      email: "eGlleXVhbmdAbWFpbC51c3RjLmVkdS5jbg==",
    },
    {
      name: "Runfeng Lin",
      email: "bHJmMjA1NDE5NzgyMEBtYWlsLnVzdGMuZWR1LmNuCg==",
      title: "Member",
    },
    {
      name: "Haohan Geng",
      email: "Z2hoM0BtYWlsLnVzdGMuZWR1LmNuCg==",
      title: "Member",
    },
    {
      name: "Jiahao Li",
      email: "bGpoMDFAbWFpbC51c3RjLmVkdS5jbgo=",
      title: "Member",
    },
    {
      name: "Jiaxuan Lin",
      email: "a2VkYWxqeEBtYWlsLnVzdGMuZWR1LmNuCg==",
      title: "Member",
    },
    {
      name: "Chengtian Hong",
      email: "aGVsbG9pdHNtZXdvd0BtYWlsLnVzdGMuZWR1LmNuCg==",
      title: "Member",
    },
    {
      name: "Likun Cui",
      email: "dXN0Y2Nsa0BtYWlsLnVzdGMuZWR1LmNuCg==",
      title: "Member",
    },
    {
      name: "Sicheng Huang",
      email: "cmF5bW9uZGh1YW5nQG1haWwudXN0Yy5lZHUuY24K",
      title: "Member",
    },
    {
      name: "Hu Zhang",
      email: "emgwQG1haWwudXN0Yy5lZHUuY24K",
      title: "Member",
    },
    {
      name: "Yanshen Hu",
      email: "aHlhbnNoZW43MTdAbWFpbC51c3RjLmVkdS5jbgo=",
      title: "Member",
    },
    {
      name: "Weishuo Sun",
      email: "c3Vud2Vpc2h1b0BtYWlsLnVzdGMuZWR1LmNuCg==",
      title: "Member",
    },
    {
      name: "Liang Yi",
      email: "eWlsMTU4QG1haWwudXN0Yy5lZHUuY24=",
      title: "Member",
    },
  ];
  const juniors: Individual[] = [
    { name: "Feiran Yu", email: "eXVmZWlyYW5AbWFpbC51c3RjLmVkdS5jbgo=" },
    { name: "Zihan Zuo", email: "eXV6dTM5Mjl6dW9AbWFpbC51c3RjLmVkdS5jbgo=" },
    { name: "Manyi Zhang", email: "emhhbmdtYW55aUBtYWlsLnVzdGMuZWR1LmNuCg==" },
    { name: "Mingzhu Chen", email: "Y2hlbm1pbmd6aHVAbWFpbC51c3RjLmVkdS5jbgo=" },
    { name: "Jinrui Liu", email: "bGpyMTE0NTE0QG1haWwudXN0Yy5lZHUuY24=" },
    { name: "Feng Wang", email: "d2FuZ2ZlbmdAbWFpbC51c3RjLmVkdS5jbg==" },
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
      school: "Shanghai Pinghe Shcool",
    },
  ];
  return (
    <>
      <Roster
        individuals={instructors}
        title="Instructors"
        icon={<MasterIcon className="size-8" />}
      />
      <Roster
        individuals={members}
        title="Members"
        icon={<MembersIcon className="size-8" />}
      />
      <Roster
        individuals={juniors}
        title="Juniors"
        icon={<BoltIcon className="size-8" />}
      />
      <Roster
        individuals={interns}
        title="Interns"
        icon={<InternsIcon className="size-8" />}
      />
    </>
  );
}
