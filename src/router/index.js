import { createRouter, createWebHistory } from 'vue-router';
import View from '../views/View';
import Home from '../views/Home/Index';

export const routes = [
    {
        path: '/',
        redirect: { name: 'Home' }
    },
    {
        path: '/index',
        name: 'Home',
        meta: { title: '首页' },
        component: Home
    },
    {
        path: '/practice',
        name: 'Practice',
        meta: { title: '练习' },
        component: View,
        children: [
            {
                path: '/practice/three',
                name: 'Three',
                meta: { title: 'Three.js' },
                component: View,
                children: [
                    {
                        path: '/practice/three/PuiEdu',
                        name: 'ThreePuiEdu',
                        meta: { title: '动力IT实训 - Three.js从入门到精通' },
                        component: View,
                        children: [
                            {
                                path: '/practice/three/PuiEdu/part-01',
                                name: 'ThreePuiEduPart01',
                                component: View,
                                meta: { title: '第一部分 入门体验' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-01/practice-02',
                                        name: 'ThreePuiEduPractice02',
                                        meta: { title: '第二课 搭建编码框架' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice02" */ '../views/Practice/three/PuiEdu/part-01/02')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-01/practice-03',
                                        name: 'ThreePuiEduPractice03',
                                        meta: { title: '第三课 第一个三维对象' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice03" */ '../views/Practice/three/PuiEdu/part-01/03')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-01/practice-04',
                                        name: 'ThreePuiEduPractice04',
                                        meta: { title: '第四课 添加坐标轴、光源和阴影效果' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice04" */ '../views/Practice/three/PuiEdu/part-01/04')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-01/practice-05',
                                        name: 'ThreePuiEduPractice05',
                                        meta: { title: '第五课 添加动效、简化试验和自适应场景' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice05" */ '../views/Practice/three/PuiEdu/part-01/05')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-02',
                                name: 'ThreePuiEduPart02',
                                component: View,
                                meta: { title: '第二部分 Web三维编程最小单元' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-02/practice-06',
                                        name: 'ThreePuiEduPractice06',
                                        meta: { title: '第六课 Scene场景类的基本方法和属性' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice06" */ '../views/Practice/three/PuiEdu/part-02/06')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-02/practice-07-01',
                                        name: 'ThreePuiEduPractice0701',
                                        meta: { title: '第七课 Geometry几何体和Mesh网格（一）' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice0701" */ '../views/Practice/three/PuiEdu/part-02/07-01')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-02/practice-07-02',
                                        name: 'ThreePuiEduPractice0702',
                                        meta: { title: '第七课 Geometry几何体和Mesh网格（二）' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice0702" */ '../views/Practice/three/PuiEdu/part-02/07-02')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-02/practice-08',
                                        name: 'ThreePuiEduPractice08',
                                        meta: { title: '第八课 透视和正交投影摄像机' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice08" */ '../views/Practice/three/PuiEdu/part-02/08')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-03',
                                name: 'ThreePuiEduPart03',
                                component: View,
                                meta: { title: '第三部分 光源详解' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-03/practice-09',
                                        name: 'ThreePuiEduPractice09',
                                        meta: { title: '第九课 AmbientLight光源和SpotLight聚光灯光源' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice09" */ '../views/Practice/three/PuiEdu/part-03/09')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-03/practice-10-01',
                                        name: 'ThreePuiEduPractice1001',
                                        meta: { title: '第十课 PointLight点光源和DirectionalLight平行光光源（一）' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice1001" */ '../views/Practice/three/PuiEdu/part-03/10-01')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-03/practice-10-02',
                                        name: 'ThreePuiEduPractice1002',
                                        meta: { title: '第十课 PointLight点光源和DirectionalLight平行光光源（二）' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice1002" */ '../views/Practice/three/PuiEdu/part-03/10-02')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-03/practice-11',
                                        name: 'ThreePuiEduPractice11',
                                        meta: { title: '第十一课 半球光光源' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice11" */ '../views/Practice/three/PuiEdu/part-03/11')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-03/practice-12',
                                        name: 'ThreePuiEduPractice12',
                                        meta: { title: '第十二课 平面光光源' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice12" */ '../views/Practice/three/PuiEdu/part-03/12')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-03/practice-13',
                                        name: 'ThreePuiEduPractice13',
                                        meta: { title: '第十三课 镜头光晕' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice13" */ '../views/Practice/three/PuiEdu/part-03/13')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-04',
                                name: 'ThreePuiEduPart04',
                                component: View,
                                meta: { title: '第四部分 几何体详解' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-14',
                                        name: 'ThreePuiEduPractice14',
                                        meta: { title: '第十四课 内置平面几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice14" */ '../views/Practice/three/PuiEdu/part-04/14')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-15',
                                        name: 'ThreePuiEduPractice15',
                                        meta: { title: '第十五课 内置常见普通几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice15" */ '../views/Practice/three/PuiEdu/part-04/15')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-16',
                                        name: 'ThreePuiEduPractice16',
                                        meta: { title: '第十六课 高级几何体-凸面几何体和车削几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice16" */ '../views/Practice/three/PuiEdu/part-04/16')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-17',
                                        name: 'ThreePuiEduPractice17',
                                        meta: { title: '第十七课 高级几何体-管道几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice17" */ '../views/Practice/three/PuiEdu/part-04/17')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-18',
                                        name: 'ThreePuiEduPractice18',
                                        meta: { title: '第十八课 拉伸几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice18" */ '../views/Practice/three/PuiEdu/part-04/18')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-19',
                                        name: 'ThreePuiEduPractice19',
                                        meta: { title: '第十九课 参数化缓冲几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice19" */ '../views/Practice/three/PuiEdu/part-04/19')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-04/practice-20',
                                        name: 'ThreePuiEduPractice20',
                                        meta: { title: '第二十课 文本缓冲几何体' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice20" */ '../views/Practice/three/PuiEdu/part-04/20')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-05',
                                name: 'ThreePuiEduPart05',
                                component: View,
                                meta: { title: '第五部分 材质详解' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-05/practice-21',
                                        name: 'ThreePuiEduPractice21',
                                        meta: { title: '第二十一课 材质常用基础属性' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice21" */ '../views/Practice/three/PuiEdu/part-05/21')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-05/practice-22',
                                        name: 'ThreePuiEduPractice22',
                                        meta: { title: '第二十二课 基础网格材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice22" */ '../views/Practice/three/PuiEdu/part-05/22')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-05/practice-23',
                                        name: 'ThreePuiEduPractice23',
                                        meta: { title: '第二十三课 深度网格材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice23" */ '../views/Practice/three/PuiEdu/part-05/23')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-05/practice-24',
                                        name: 'ThreePuiEduPractice24',
                                        meta: { title: '第二十四课 法线网格材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice24" */ '../views/Practice/three/PuiEdu/part-05/24')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-05/practice-25',
                                        name: 'ThreePuiEduPractice25',
                                        meta: { title: '第二十五课 Lambert网络材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice25" */ '../views/Practice/three/PuiEdu/part-05/25')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-05/practice-26',
                                        name: 'ThreePuiEduPractice26',
                                        meta: { title: '第二十六课 标准、物理材质和创建自己的着色器材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice26" */ '../views/Practice/three/PuiEdu/part-05/26')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-06',
                                name: 'ThreePuiEduPart06',
                                component: View,
                                meta: { title: '第六部分 粒子系统详解' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-06/practice-27',
                                        name: 'ThreePuiEduPractice27',
                                        meta: { title: '第二十七课  精灵与精灵材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice27" */ '../views/Practice/three/PuiEdu/part-06/27')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-06/practice-28',
                                        name: 'ThreePuiEduPractice28',
                                        meta: { title: '第二十八课 点云与点云材质' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice28" */ '../views/Practice/three/PuiEdu/part-06/28')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-06/practice-29',
                                        name: 'ThreePuiEduPractice29',
                                        meta: { title: '第二十九课 下雨的粒子效果' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice29" */ '../views/Practice/three/PuiEdu/part-06/29')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-06/practice-30',
                                        name: 'ThreePuiEduPractice30',
                                        meta: { title: '第三十课 下雪的粒子效果' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice30" */ '../views/Practice/three/PuiEdu/part-06/30')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-07',
                                name: 'ThreePuiEduPart07',
                                component: View,
                                meta: { title: '第七部分 模型加载详解' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-07/practice-31',
                                        name: 'ThreePuiEduPractice31',
                                        meta: { title: '第三十一课 几何体的组合与合并' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice31" */ '../views/Practice/three/PuiEdu/part-07/31')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-07/practice-32',
                                        name: 'ThreePuiEduPractice32',
                                        meta: { title: '第三十二课 glTF模型加载' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice32" */ '../views/Practice/three/PuiEdu/part-07/32')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-07/practice-33',
                                        name: 'ThreePuiEduPractice33',
                                        meta: { title: '第三十三课 OBJ与MTL模型加载' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice33" */ '../views/Practice/three/PuiEdu/part-07/33')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-07/practice-34',
                                        name: 'ThreePuiEduPractice34',
                                        meta: { title: '第三十四课 FBX模型的加载' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice34" */ '../views/Practice/three/PuiEdu/part-07/34')
                                    }
                                ]
                            },
                            {
                                path: '/practice/three/PuiEdu/part-08',
                                name: 'ThreePuiEduPart08',
                                component: View,
                                meta: { title: '第八部分 纹理详解' },
                                children: [
                                    {
                                        path: '/practice/three/PuiEdu/part-08/practice-35',
                                        name: 'ThreePuiEduPractice35',
                                        meta: { title: '第三十五课 纹理定义网格的颜色-地月运行' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice35" */ '../views/Practice/three/PuiEdu/part-08/35')
                                    },
                                    {
                                        path: '/practice/three/PuiEdu/part-08/practice-36',
                                        name: 'ThreePuiEduPractice36',
                                        meta: { title: '第三十六课 凹凸法线位移贴图的加载' },
                                        component: () => import(/* webpackChunkName: "ThreePuiEduPractice36" */ '../views/Practice/three/PuiEdu/part-08/36')
                                    }
                                ]
                            }
                        ]
                    },
                ]
            },
            {
                path: '/practice/cesium',
                name: 'Cesium',
                meta: { title: 'Cesium.js' },
                component: View,
                children: [
                    {
                        path: '/practice/cesium/PuiEdu',
                        name: 'CesiumPuiEdu',
                        meta: { title: '动力IT实训 - CesiumJS从入门到精通' },
                        component: View,
                        children: [
                            {
                                path: '/practice/cesium/PuiEdu/practice-04',
                                name: 'CesiumPuiEduPractice04',
                                meta: { title: '第四课 创建第一个Cesium地球' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice04" */ '../views/Practice/cesium/PuiEdu/04')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-05-01',
                                name: 'CesiumPuiEduPractice0501',
                                meta: { title: '第五课 Cesium查看器 (一)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0501" */ '../views/Practice/cesium/PuiEdu/05-01')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-05-02',
                                name: 'CesiumPuiEduPractice0502',
                                meta: { title: '第五课 Cesium场景 (二)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0502" */ '../views/Practice/cesium/PuiEdu/05-02')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-05-03',
                                name: 'CesiumPuiEduPractice0503',
                                meta: { title: '第五课 Cesium实体 (三)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0503" */ '../views/Practice/cesium/PuiEdu/05-03')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-05-4',
                                name: 'CesiumPuiEduPractice0504',
                                meta: { title: '第五课 Cesium数据源 (四)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0504" */ '../views/Practice/cesium/PuiEdu/05-04')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-07-01',
                                name: 'CesiumPuiEduPractice0701',
                                meta: { title: '第七课 Cesium相机系统 (一)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0701" */ '../views/Practice/cesium/PuiEdu/07-01')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-07-2',
                                name: 'CesiumPuiEduPractice0702',
                                meta: { title: '第七课 Cesium相机系统 (二)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0702" */ '../views/Practice/cesium/PuiEdu/07-02')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-07-03',
                                name: 'CesiumPuiEduPractice0703',
                                meta: { title: '第七课 Cesium相机系统 (三)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice0703" */ '../views/Practice/cesium/PuiEdu/07-03')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-08',
                                name: 'CesiumPuiEduPractice08',
                                meta: { title: '第八课 Cesium相机系统 (四)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice08" */ '../views/Practice/cesium/PuiEdu/08')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-09',
                                name: 'CesiumPuiEduPractice09',
                                meta: { title: '第九课 Cesium地图与地形的加载' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice09" */ '../views/Practice/cesium/PuiEdu/09')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-10',
                                name: 'CesiumPuiEduPractice10',
                                meta: { title: '第十课 Cesium建筑体添加和使用' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice10" */ '../views/Practice/cesium/PuiEdu/10')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-11',
                                name: 'CesiumPuiEduPractice11',
                                meta: { title: '第十一课 Cesium空间数据加载' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice11" */ '../views/Practice/cesium/PuiEdu/11')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-12',
                                name: 'CesiumPuiEduPractice12',
                                meta: { title: '第十二课 Cesium空间数据管理' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice12" */ '../views/Practice/cesium/PuiEdu/12')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-13',
                                name: 'CesiumPuiEduPractice13',
                                meta: { title: '第十三课 Cesium鼠标交互、数据查询' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice13" */ '../views/Practice/cesium/PuiEdu/13')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-15-01',
                                name: 'CesiumPuiEduPractice1501',
                                meta: { title: '第十五课 动态数据格式CZML (一)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice1501" */ '../views/Practice/cesium/PuiEdu/15-01')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-15-02',
                                name: 'CesiumPuiEduPractice1502',
                                meta: { title: '第十五课 动态数据格式CZML (二)' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice1502" */ '../views/Practice/cesium/PuiEdu/15-02')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-17',
                                name: 'CesiumPuiEduPractice17',
                                meta: { title: '实践课（十七） 散点图效果的实现' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice17" */ '../views/Practice/cesium/PuiEdu/17')
                            },
                            {
                                path: '/practice/cesium/PuiEdu/practice-27',
                                name: 'CesiumPuiEduPractice27',
                                meta: { title: '实践课（二十七） 飞行轨迹效果的实现' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduPractice27" */ '../views/Practice/cesium/PuiEdu/27')
                            },
                        ]
                    },
                    {
                        path: '/practice/cesium/BiliBili-01',
                        name: 'CesiumBiliBili01',
                        meta: { title: '领绿Education - Cesium基础入门教程16讲' },
                        component: View,
                        children: [
                            {
                                path: '/practice/cesium/BiliBili-01/practice-04',
                                name: 'CesiumBiliBili01Practice04',
                                meta: { title: '第四课 Cesium初始化界面' },
                                component: () => import(/* webpackChunkName: "CesiumPuiEduBiliBili01Practice04" */ '../views/Practice/cesium/BiliBili01/04')
                            },
                        ]
                    }
                ]
            }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'Error-404',
        component: () => import(/* webpackChunkName: "error-404" */ '../views/Error/Error404')
    }
];

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes
});

export default router;
