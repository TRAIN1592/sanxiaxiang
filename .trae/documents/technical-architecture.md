# 三下乡成果展示网站 - 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        A["React应用"]
        B["路由管理"]
        C["状态管理"]
    end
    
    subgraph Components["组件层"]
        D["公共组件"]
        E["页面组件"]
        F["布局组件"]
    end
    
    subgraph Assets["资源层"]
        G["图片资源"]
        H["视频资源"]
        I["PPT/文档"]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    E --> G
    E --> H
    E --> I
```

## 2. 技术说明

* **前端框架**：React 18 + TypeScript

* **样式方案**：Tailwind CSS 3 + CSS Modules（用于复杂动画）

* **构建工具**：Vite

* **路由管理**：React Router 6

* **动画库**：Framer Motion（页面切换、交互动画）

* **视频播放**：React Player 或原生 video 标签

* **PPT展示**：自定义幻灯片组件，支持图片/iframe嵌入

* **图标**：Lucide React 或 Heroicons

## 3. 路由定义

| 路由路径        | 页面组件         | 说明             |
| ----------- | ------------ | -------------- |
| `/`         | HomePage     | 首页，展示项目概览和模块导航 |
| `/qinqiang` | QinQiangPage | 秦腔模块详情页        |
| `/piying`   | PiYingPage   | 皮影模块详情页        |
| `/other`    | OtherPage    | 其他非遗模块详情页（可扩展） |

## 4. 组件架构

### 4.1 公共组件

| 组件名称             | 功能描述              |
| ---------------- | ----------------- |
| `Navbar`         | 顶部导航栏，包含Logo和模块链接 |
| `Footer`         | 底部信息栏，团队信息、版权声明   |
| `ModuleCard`     | 模块导航卡片，支持悬停动画     |
| `VideoPlayer`    | 视频播放器组件，支持自定义控制   |
| `PPTViewer`      | PPT幻灯片查看器，支持翻页    |
| `BackToTop`      | 返回顶部按钮            |
| `LoadingSpinner` | 加载动画组件            |

### 4.2 页面组件

| 组件名称           | 组成部分                                     |
| -------------- | ---------------------------------------- |
| `HomePage`     | HeroSection + ModuleGrid + TeamSection   |
| `QinQiangPage` | IntroSection + VideoSection + PPTSection |
| `PiYingPage`   | IntroSection + VideoSection + PPTSection |

## 5. 数据结构

### 5.1 模块数据模型

```typescript
interface Module {
  id: string;
  name: string;
  title: string;
  description: string;
  coverImage: string;
  route: string;
}

interface ModuleDetail {
  id: string;
  name: string;
  introduction: {
    history: string;
    features: string[];
    significance: string;
  };
  images: string[];
  videos: {
    title: string;
    url: string;
    thumbnail?: string;
  }[];
  ppt: {
    slides: string[]; // 图片路径数组
    title: string;
  };
}
```

### 5.2 团队数据模型

```typescript
interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  description?: string;
}

interface TeamInfo {
  name: string;
  slogan: string;
  members: TeamMember[];
  advisors: TeamMember[];
}
```

## 6. 资源组织

```
public/
├── images/
│   ├── hero-bg.jpg          # 首页背景
│   ├── qinqiang/            # 秦腔模块图片
│   │   ├── cover.jpg
│   │   └── gallery/
│   ├── piying/              # 皮影模块图片
│   │   ├── cover.jpg
│   │   └── gallery/
│   └── team/                # 团队成员头像
├── videos/
│   ├── qinqiang.mp4         # 秦腔相关视频
│   └── piying.mp4           # 皮影相关视频
└── ppt/
    ├── qinqiang/            # 秦腔PPT图片
    └── piying/              # 皮影PPT图片
```

## 7. 性能优化策略

* **图片优化**：使用 WebP 格式，懒加载，响应式图片

* **视频优化**：预加载封面，点击后加载视频源

* **代码分割**：按路由懒加载页面组件

* **动画优化**：使用 CSS transform 和 will-change 提升性能

