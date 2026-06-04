## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React 组件"] --> B["路由管理 React Router"]
        B --> C["页面组件"]
        C --> D["UI 组件库"]
    end
    
    subgraph "数据层"
        E["本地 JSON 数据"] --> C
        F["静态资源 视频/图片"] --> C
    end
    
    subgraph "展示层"
        C --> G["首页"]
        C --> H["模块页"]
        C --> I["组件"]
    end
```

## 2. 技术说明

- **前端框架**: React@18 + TypeScript
- **构建工具**: Vite@5
- **样式方案**: TailwindCSS@3 + 自定义 CSS 变量
- **路由管理**: React Router v6
- **动画库**: Framer Motion（页面转场、滚动动画）
- **视频播放**: 原生 HTML5 video + 自定义控件
- **PPT 演示**: 自定义轮播组件，支持键盘导航
- **图标**: Lucide React

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页 - 动态引导、项目简介、模块导航 |
| /qinqiang | 秦腔模块页 - 文字介绍、视频、PPT |
| /piying | 皮影模块页 - 文字介绍、视频、PPT |
| /paper-cutting | 剪纸模块页（预留扩展） |

## 4. 数据结构定义

### 4.1 模块数据模型

```typescript
interface ModuleData {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  sections: Section[];
  videos: VideoItem[];
  ppt: PPTSlide[];
}

interface Section {
  title: string;
  content: string;
  image?: string;
}

interface VideoItem {
  title: string;
  src: string;
  thumbnail?: string;
}

interface PPTSlide {
  title: string;
  content: string;
  image?: string;
  background?: string;
}
```

### 4.2 模拟数据

项目初期使用本地 JSON 文件存储内容数据，方便后期替换为真实数据。

## 5. 组件架构

```mermaid
graph LR
    A["App"] --> B["HomePage"]
    A --> C["ModulePage"]
    B --> D["HeroSection"]
    B --> E["IntroSection"]
    B --> F["ModuleNav"]
    B --> G["TeamSection"]
    C --> H["ModuleHeader"]
    C --> I["ContentSection"]
    C --> J["VideoPlayer"]
    C --> K["PPTViewer"]
```

## 6. 项目结构

```
sanxiaxiang/
├── public/
│   ├── videos/          # 视频资源
│   └── images/          # 图片资源
├── src/
│   ├── components/      # 可复用组件
│   │   ├── Hero.tsx
│   │   ├── ModuleCard.tsx
│   │   ├── VideoPlayer.tsx
│   │   └── PPTViewer.tsx
│   ├── pages/           # 页面组件
│   │   ├── HomePage.tsx
│   │   └── ModulePage.tsx
│   ├── data/            # 数据文件
│   │   └── modules.ts
│   ├── styles/          # 样式文件
│   │   └── globals.css
│   ├── types/           # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```
