import ArticleIcon from "@material-symbols/svg-400/rounded/article.svg?react";

export default function Publications() {
  return (
    <section
      className="p-6 flex flex-col items-center scroll-mt-[72px]"
      id="publications"
    >
      <h1 className="text-3xl flex items-center gap-2 mb-12">
        <ArticleIcon className="size-8" />
        Publications
      </h1>
      <ul className="list-disc pl-4 *:mb-4">
        <li>
          Duan, Yifan, et al. "Cellmap: Enhancing lidar slam through elastic and
          lightweight spherical map representation." 2025 IEEE International
          Conference on Robotics and Automation (ICRA). IEEE, 2025.
        </li>
        <li>
          Lin, Xinrui, et al. "Improving efficiency of answer set planning with
          rough solutions from large language models for robotic task planning."
          Proceedings of the Thirty-Fourth International Joint Conference on
          Artificial Intelligence. 2025.
        </li>
        <li>
          Yu W, Peng J, Ying Y, et al. Mhrc: Closed-loop decentralized
          multi-heterogeneous robot collaboration with large language models[J].
          arXiv preprint arXiv:2409.16030, 2024.
        </li>
        <li>
          Yu, Wenhao, et al. "Pathrl: An end-to-end path generation method for
          collision avoidance via deep reinforcement learning." 2024 IEEE
          International Conference on Robotics and Automation (ICRA). IEEE,
          2024.
        </li>
        <li>
          Zhang, Xuyang, et al. "NaviFormer: A Data-Driven Robot Navigation
          Approach via Sequence Modeling and Path Planning with Safety
          Verification." 2024 IEEE International Conference on Robotics and
          Automation (ICRA). IEEE, 2024.
        </li>
        <li>
          Yu, Wenhao, et al. "Ldp: A local diffusion planner for efficient robot
          navigation and collision avoidance." 2024 IEEE/RSJ International
          Conference on Intelligent Robots and Systems (IROS). IEEE, 2024.
        </li>
        <li>
          Zhang, Xinran, et al. "Map++: Towards user-participatory visual SLAM
          systems with efficient map expansion and sharing." Proceedings of the
          30th Annual International Conference on Mobile Computing and
          Networking. 2024.
        </li>
        <li>
          Qiu, Quecheng, et al. "Training a non-cooperator to identify
          vulnerabilities and improve robustness for robot navigation." IEEE
          Robotics and Automation Letters 8.8 (2023): 4465-4472.
        </li>
        <li>
          Chen, Yuan, et al. "Deep reinforcement learning for
          localizability-enhanced navigation in dynamic human environments."
          arXiv preprint arXiv:2303.12354 (2023).
        </li>
        <li>
          Qiu, Quecheng, et al. "Learning to socially navigate in
          pedestrian-rich environments with interaction capacity." 2022
          International Conference on Robotics and Automation (ICRA). IEEE,
          2022.
        </li>
      </ul>
      <p className="text-center text-secondary text-sm">
        The publications listed above represent the team's achievements in
        recent years. For the components utilized in the RoboCup competition,
        please refer to our Team Description Paper.
      </p>
    </section>
  );
}
