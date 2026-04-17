# 山川志设计与实现骨架

## 1. 信息架构

- 首页 `/`
  - 项目定位
  - 数据统计
  - 全国地图预览
  - 精选名山
- 全国地图页 `/explore`
  - 全国总览地图
  - 热度榜单
  - 省域聚类入口
- 省份页 `/province/[slug]`
  - 省份简介
  - 当前省高亮地图
  - 筛选器
  - 省内名山列表
- 名山详情页 `/mountain/[id]`
  - Hero 区
  - 元信息区
  - 山峰介绍
  - 推荐路线
  - 本地状态操作
  - 相似推荐

## 2. 页面清单

- 首页：承担第一眼冲击力、项目故事和入口收束。
- 全国地图页：承担地图交互与全国尺度信息表达。
- 省份页：承担局部高亮、筛选和同省对比。
- 名山详情页：承担单山叙事、状态交互和推荐延展。
- 404 页：处理无数据省份或错误路径。

## 3. 核心组件清单

- `SiteHeader`
- `AmbientBackdrop`
- `SectionFrame`
- `StatsStrip`
- `NationalMap`
- `MountainCard`
- `StatusPanel`
- `ProvinceExplorer`

## 4. 数据结构设计

### ProvinceRecord

- `slug`
- `name`
- `shortName`
- `region`
- `centroid`
- `size`
- `variant`
- `summary`
- `mist`

### MountainRecord

- `id`
- `slug`
- `name`
- `provinceSlug`
- `provinceName`
- `city`
- `coordinates`
- `elevationM`
- `difficulty`
- `heat`
- `bestSeasons`
- `tags`
- `coverImage`
- `palette`
- `summary`
- `description`
- `route`
- `systems`

### 状态存储

- `wantToGo`
- `visited`
- `summited`
- `favorite`

## 5. 目录结构建议

```text
src/
  app/
    explore/
    mountain/[id]/
    province/[slug]/
  components/
    map/
    mountains/
    province/
    shared/
  data/
  hooks/
  lib/
public/
  images/
docs/
  plans/
```

## 6. MVP 开发步骤

1. 初始化 Next.js、TypeScript、Tailwind 和全局视觉变量。
2. 定义省份与名山静态数据模型，先收录全国前 50 名山。
3. 实现全国地图抽象投影组件与点位交互。
4. 完成首页与全国页的排版和榜单卡片。
5. 完成省份页筛选交互和省内列表。
6. 完成详情页与 localStorage 状态操作。
7. 做一次构建验证与响应式收尾。

## 7. 当前已落地的基础骨架

- 首页：已接入 Hero、统计、全国地图与精选名山。
- 全国页：已接入完整地图、分布榜单、热度卡片。
- 省份页：已接入动态路由、筛选交互和高亮地图。
- 详情页：已接入 Hero、信息排版、本地状态和相似推荐。
