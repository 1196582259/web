export const servers = [
  {
    id: 1,
    title: '服务器一',
    ip: '127.0.0.1',
    port: 25565,
    hasCave: true,
    lastRunTime: Date.now(),
    archivePath: '/path/to/archive/1'
  },
  {
    id: 2,
    title: '服务器二',
    ip: '127.0.0.2',
    port: 25566,
    hasCave: false,
    lastRunTime: Date.now(),
    archivePath: '/path/to/archive/2'
  },
  {
    id: 3,
    title: '服务器三',
    ip: '127.0.0.3',
    port: 25567,
    hasCave: true,
    lastRunTime: Date.now(),
    archivePath: '/path/to/archive/3'
  },
  {
    id: 4,
    title: '服务器四',
    ip: '127.0.0.4',
    port: 25568,
    hasCave: false,
    lastRunTime: Date.now()
  },
  {
    id: 5,
    title: '服务器五',
    ip: '127.0.0.5',
    port: 25569,
    hasCave: true
  },
  {
    id: 6,
    title: '服务器六',
    ip: '127.0.0.6',
    port: 25570,
    hasCave: false
  },
  {
    id: 7,
    title: '服务器七',
    ip: '127.0.0.7',
    port: 25571,
    hasCave: true
  }
];

type NETWORK = {
  cluster_cloud_id: string; // 服务器ID
  cluster_name: string; // 服务器名称
  cluster_description: string; // 服务器描述
  cluster_language: string; // 服务器语言
  cluster_password: string; // 服务器密码
  lan_only_cluster: boolean; // 仅允许本地连接
  offline_cluster: boolean; // 允许离线连接
};

type MISC = {
  console_enabled: boolean; // 允许控制台 -- 可作弊
};

type GAMEPLAYER = {
  game_mode: 'survival' | 'endless' | 'wilderness' | 'creative'; // 游戏模式 生存|无尽|荒野|创造
  max_players: number; // 最大玩家数
  pause_when_empty: boolean; // 当无人时暂停游戏
  pvp: boolean; // 允许PvP
};

type SHARD = {
  bind_ip: string;
  cluster_key: string;
  master_ip: string;
  master_port: number;
  shard_enabled: boolean;
};

// 服务端返回的原始数据类型
export type DontStarveServerData = {
  serverDir: string;
  config: {
    network: NETWORK;
    misc: MISC;
    gameplayer?: GAMEPLAYER;
    shard: SHARD;
  };
};
