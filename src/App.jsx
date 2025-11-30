import React, { useState, useEffect, useRef } from 'react';
import { Button, Drawer, Slider, Select, Checkbox, Input, Space } from 'antd';
import { SettingOutlined,CloseOutlined } from '@ant-design/icons';
import './App.css';
import ControlPanel from './components/ControlPanel';

const { TextArea } = Input;

function App() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [saveStatusVisible, setSaveStatusVisible] = useState(false);
  const [saveStatusError, setSaveStatusError] = useState(false);
  const [saveStatusText, setSaveStatusText] = useState('图片保存成功！');
  const canvasRef = useRef(null);
  const previewScaleRef = useRef(100);
  const showGridRef = useRef(false);

  // 颜色映射
  const colorMap = {
    "橙色": "#E07723",
    "血红色": "#A50000",
    "冷静蓝": "#267CA4",
    "浅绿色": "#A6C44C",
    "深棕色": "#3F3021",
    "深灰": "#414041",
    "纯白": "#FFFFFF",
    "纯黑": "#000000",
    "红色": "#FF0000",
    "蓝色": "#0000FF",
    "灰色": "#808080"
  };

  // 当前自定义颜色
  const [customColors, setCustomColors] = useState({
    "top": "#FFFFFF",
    "middle": "#FFFFFF",
    "bottom": "#FFFFFF",
    "top-sub": "#FFFFFF",
    "middle-sub1": "#FFFFFF",
    "middle-sub2": "#FFFFFF",
    "bottom-sub": "#FFFFFF",
    "solid-bg": "#414041" // 纯色背景自定义颜色
  });

  // 当前背景图片
  const [currentBackground, setCurrentBackground] = useState(new Image());
  const [textureOverlays, setTextureOverlays] = useState({
    "none": null,
    "BakemonogatariStyle.png": new Image(),
    "BakemonogatariSetting.png": new Image()
  });
  const [currentBgType, setCurrentBgType] = useState("solid"); // 默认改为纯色背景

  // 初始化状态
  const [state, setState] = useState({
    // 画布设置
    canvasWidth: 1600,
    canvasHeight: 900,
    canvasScale: 100,
    layoutDirection: "horizontal",
    
    // 背景设置
    solidBgColor: "深棕色",
    textureOverlay: "BakemonogatariStyle.png",
    textureOpacity: 50,
    backgroundImage: "3E4534.png", // 默认背景图片
    customBackgroundImage: null, // 自定义背景图片
    
    // 顶部文字
    topText: "",
    topFontSize: 40,
    topColor: "纯白",
    topFontFamily: "HGPMinchoB",
    topVisible: true,
    topBold: false,
    topAlign: "center",
    
    // 顶部副文本
    topSubText: "顶部副文本",
    topSubVisible: false,
    topSubFontSize: 20,
    topSubColor: "纯白",
    topSubFontFamily: "HGPMinchoB",
    topSubOffsetY: 0,
    topSubOffsetX: 0,
    
    // 中部文字
    middleText: "黑 齣",
    middleFontSize: 40,
    middleColor: "纯白",
    middleFontFamily: "HGPMinchoB",
    middleVisible: true,
    middleBold: false,
    
    // 中部副文本1
    middleSub1Text: "（kuro.）",
    middleSub1Visible: true,
    middleSub1FontSize: 20,
    middleSub1Color: "纯白",
    middleSub1FontFamily: "Monotype Corsiva",
    middleSub1OffsetY: -40,
    middleSub1OffsetX: 0,
    
    // 中部副文本2
    middleSub2Text: "（629）",
    middleSub2Visible: true,
    middleSub2FontSize: 18,
    middleSub2Color: "纯白",
    middleSub2FontFamily: "HGPMinchoB",
    middleSub2OffsetY: -70,
    middleSub2OffsetX: 0,
    
    // 底部文字
    bottomText: "動 畫 番 號    無 シ",
    bottomFontSize: 30,
    bottomColor: "纯白",
    bottomFontFamily: "HGPMinchoB",
    bottomVisible: true,
    bottomBold: false,
    bottomAlign: "center",
    
    // 底部副文本
    bottomSubText: "底部副文本",
    bottomSubVisible: false,
    bottomSubFontSize: 20,
    bottomSubColor: "纯白",
    bottomSubFontFamily: "HGPMinchoB",
    bottomSubOffsetY: 0,
    bottomSubOffsetX: 0,
  });

  // 导入纹理图片
  useEffect(() => {
    // 动态导入纹理图片
    Promise.all([
      import('./images/BakemonogatariStyle.png'),
      import('./images/BakemonogatariSetting.png')
    ]).then(([styleImport, settingImport]) => {
      // 创建图片对象并设置已导入的资源URL
      const styleImage = new Image();
      styleImage.src = styleImport.default;
      
      const settingImage = new Image();
      settingImage.src = settingImport.default;
      
      // 由于Vite的静态资源导入已经完成，直接设置textureOverlays
      const overlays = {
        "none": null,
        "BakemonogatariStyle.png": styleImage,
        "BakemonogatariSetting.png": settingImage
      };
      setTextureOverlays(overlays);
      console.log('纹理图片导入成功并设置完成');
    }).catch(error => {
      console.error('纹理图片导入失败:', error);
      // 失败时创建空对象以避免应用崩溃
      setTextureOverlays({ "none": null });
    });
    
    // 设置背景图片
    const bgImage = new Image();
    bgImage.crossOrigin = "Anonymous";
    bgImage.src = '/background/322617.png';
    bgImage.onload = () => {
      setCurrentBackground(bgImage);
      updatePreview();
    };
    
    // 初始化画布
    updatePreview();
  }, []);

  // 监听state变化，自动更新预览
  useEffect(() => {
    updatePreview();
  }, [state, currentBgType, customColors]);

  // 更新预览
  const updatePreview = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = state.canvasWidth;
    const height = state.canvasHeight;
    
    canvas.width = width;
    canvas.height = height;
    
    // 统一的纹理应用函数
    const applyTextureOverlay = (ctx, width, height) => {
      if (state.textureOverlay !== "none" && textureOverlays[state.textureOverlay]) {
        const texture = textureOverlays[state.textureOverlay];
        console.log('textarea',texture,texture.complete,texture.naturalHeight)
        // 检查图片是否成功加载（需要同时检查complete和naturalHeight > 0）
        if (texture && texture.complete && texture.naturalHeight > 0) {
          ctx.globalAlpha = state.textureOpacity / 100;
          ctx.drawImage(texture, 0, 0, width, height);
          ctx.globalAlpha = 1;
        } else {
          console.warn('Texture image failed to load or is in broken state:', state.textureOverlay);
        }
      }
    };

    // 绘制背景
    if (currentBgType === "solid") {
      // 纯色背景
      let bgColor = colorMap[state.solidBgColor] || customColors['solid-bg'];
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
      
      // 应用纹理
      applyTextureOverlay(ctx, width, height);
    } else {
      // 图片背景
      try {
        if (state.backgroundImage === 'custom' && state.customBackgroundImage) {
          // 使用自定义背景图片
          const bgImage = new Image();
          bgImage.crossOrigin = "Anonymous";
          bgImage.src = state.customBackgroundImage;
          
          // 检查图片是否已经加载
          if (bgImage.complete && bgImage.naturalHeight > 0) {
            ctx.drawImage(bgImage, 0, 0, width, height);
            // 应用纹理
            applyTextureOverlay(ctx, width, height);
          } else {
            // 图片未加载完成，使用纯色背景
            ctx.fillStyle = "#414041";
            ctx.fillRect(0, 0, width, height);
            // 应用纹理
            applyTextureOverlay(ctx, width, height);
            // 异步加载图片并重新绘制
            bgImage.onload = () => {
              ctx.drawImage(bgImage, 0, 0, width, height);
              // 应用纹理
              applyTextureOverlay(ctx, width, height);
              // 重新绘制文字和网格
              if (showGridRef.current) {
                drawGrid(ctx, width, height);
              }
              drawText(ctx, width, height);
            };
          }
        } else {
          // 使用内置背景图片
          const bgImage = new Image();
          bgImage.crossOrigin = "Anonymous";
          // 构建完整的图片URL
          bgImage.src = `/src/images/${state.backgroundImage}`;
          
          // 检查图片是否已经加载
          if (bgImage.complete && bgImage.naturalHeight > 0) {
            ctx.drawImage(bgImage, 0, 0, width, height);
            // 应用纹理
            applyTextureOverlay(ctx, width, height);
          } else {
            // 图片未加载完成，使用纯色背景
            ctx.fillStyle = "#414041";
            ctx.fillRect(0, 0, width, height);
            // 应用纹理
            applyTextureOverlay(ctx, width, height);
            // 异步加载图片并重新绘制
            bgImage.onload = () => {
              ctx.drawImage(bgImage, 0, 0, width, height);
              // 应用纹理
              applyTextureOverlay(ctx, width, height);
              // 重新绘制文字和网格
              if (showGridRef.current) {
                drawGrid(ctx, width, height);
              }
              drawText(ctx, width, height);
            };
          }
        }
      } catch (error) {
        // 出错时使用纯色背景
        ctx.fillStyle = "#414041";
        ctx.fillRect(0, 0, width, height);
        // 应用纹理
        applyTextureOverlay(ctx, width, height);
      }
    }
    
    // 绘制网格
    if (showGridRef.current) {
      drawGrid(ctx, width, height);
    }
    
    // 绘制文字
    drawText(ctx, width, height);
  };

  // 绘制网格
  const drawGrid = (ctx, width, height) => {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
    ctx.lineWidth = 1;
    
    // 绘制垂直线
    for (let x = 0; x <= width; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    // 绘制水平线
    for (let y = 0; y <= height; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };

  // 绘制文字
  const drawText = (ctx, width, height) => {
    // 绘制顶部文字
    if (state.topVisible) {
      drawTextElement(ctx, state.topText, {
        x: width / 2,
        y: 100,
        fontSize: state.topFontSize,
        color: colorMap[state.topColor] || customColors['top'],
        fontFamily: state.topFontFamily,
        bold: state.topBold,
        align: state.topAlign
      });
    }
    
    // 绘制顶部副文本
    if (state.topSubVisible) {
      drawTextElement(ctx, state.topSubText, {
        x: width / 2 + state.topSubOffsetX,
        y: 100 + state.topSubOffsetY,
        fontSize: state.topSubFontSize,
        color: colorMap[state.topSubColor] || customColors['top-sub'],
        fontFamily: state.topSubFontFamily,
        bold: false,
        align: "center"
      });
    }
    
    // 绘制中部文字
    if (state.middleVisible) {
      drawTextElement(ctx, state.middleText, {
        x: width / 2,
        y: height / 2,
        fontSize: state.middleFontSize,
        color: colorMap[state.middleColor] || customColors['middle'],
        fontFamily: state.middleFontFamily,
        bold: state.middleBold,
        align: "center"
      });
    }
    
    // 绘制中部副文本1
    if (state.middleSub1Visible) {
      drawTextElement(ctx, state.middleSub1Text, {
        x: width / 2 + state.middleSub1OffsetX,
        y: height / 2 + state.middleSub1OffsetY,
        fontSize: state.middleSub1FontSize,
        color: colorMap[state.middleSub1Color] || customColors['middle-sub1'],
        fontFamily: state.middleSub1FontFamily,
        bold: false,
        align: "center"
      });
    }
    
    // 绘制中部副文本2
    if (state.middleSub2Visible) {
      drawTextElement(ctx, state.middleSub2Text, {
        x: width / 2 + state.middleSub2OffsetX,
        y: height / 2 + state.middleSub2OffsetY,
        fontSize: state.middleSub2FontSize,
        color: colorMap[state.middleSub2Color] || customColors['middle-sub2'],
        fontFamily: state.middleSub2FontFamily,
        bold: false,
        align: "center"
      });
    }
    
    // 绘制底部文字
    if (state.bottomVisible) {
      drawTextElement(ctx, state.bottomText, {
        x: width / 2,
        y: height - 100,
        fontSize: state.bottomFontSize,
        color: colorMap[state.bottomColor] || customColors['bottom'],
        fontFamily: state.bottomFontFamily,
        bold: state.bottomBold,
        align: state.bottomAlign
      });
    }
    
    // 绘制底部副文本
    if (state.bottomSubVisible) {
      drawTextElement(ctx, state.bottomSubText, {
        x: width / 2 + state.bottomSubOffsetX,
        y: height - 100 + state.bottomSubOffsetY,
        fontSize: state.bottomSubFontSize,
        color: colorMap[state.bottomSubColor] || customColors['bottom-sub'],
        fontFamily: state.bottomSubFontFamily,
        bold: false,
        align: "center"
      });
    }
  };

  // 绘制文字元素
  const drawTextElement = (ctx, text, options) => {
    const { x, y, fontSize, color, fontFamily, bold, align } = options;
    
    ctx.font = `${bold ? 'bold' : ''} ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    
    // 处理换行
    const lines = text.split('\n');
    const lineHeight = fontSize * 1.2;
    const startY = y - (lines.length - 1) * lineHeight / 2;
    
    lines.forEach((line, index) => {
      ctx.fillText(line, x, startY + index * lineHeight);
    });
  };

  // 保存图片
  const saveImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    try {
      // 创建一个临时画布，不包含网格
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      
      // 绘制内容（不包含网格）
      tempCtx.drawImage(canvas, 0, 0);
      
      // 保存图片
      const link = document.createElement('a');
      link.download = '物语风格文字.png';
      link.href = tempCanvas.toDataURL();
      link.click();
      
      // 显示保存成功提示
      setSaveStatusText('图片保存成功！');
      setSaveStatusError(false);
      setSaveStatusVisible(true);
      setTimeout(() => setSaveStatusVisible(false), 2000);
    } catch (error) {
      console.error('保存图片失败:', error);
      
      // 显示保存失败提示
      setSaveStatusText('图片保存失败！');
      setSaveStatusError(true);
      setSaveStatusVisible(true);
      setTimeout(() => setSaveStatusVisible(false), 2000);
    }
  };

  // 打开颜色选择器
  const openColorPicker = (target) => {
    const colorPicker = document.createElement('input');
    colorPicker.type = 'color';
    colorPicker.value = customColors[target] || '#FFFFFF';
    
    colorPicker.addEventListener('change', () => {
      setCustomColors(prev => ({
        ...prev,
        [target]: colorPicker.value
      }));
      updatePreview();
    });
    
    colorPicker.click();
  };

  // 打开纯色背景颜色选择器
  const openSolidBgColorPicker = (event) => {
    const colorPicker = document.createElement('input');
    colorPicker.type = 'color';
    colorPicker.value = customColors['solid-bg'] || '#414041';
    
    // 样式设置
    colorPicker.style.position = 'fixed';
    colorPicker.style.opacity = '0';
    colorPicker.style.pointerEvents = 'none';
    document.body.appendChild(colorPicker);
    
    // 如果有事件目标（按钮），将颜色选择器定位在按钮旁边
    if (event && event.currentTarget) {
      const buttonRect = event.currentTarget.getBoundingClientRect();
      // 设置颜色选择器位置在按钮的右下方
      colorPicker.style.left = `${buttonRect.right + 5}px`;
      colorPicker.style.top = `${buttonRect.top}px`;
    }
    
    colorPicker.addEventListener('change', () => {
      setCustomColors(prev => ({
        ...prev,
        'solid-bg': colorPicker.value
      }));
      updatePreview();
      // 移除临时颜色选择器
      setTimeout(() => {
        if (colorPicker.parentNode) {
          document.body.removeChild(colorPicker);
        }
      }, 100);
    });
    
    // 点击外部时移除颜色选择器
    const handleClickOutside = () => {
      if (colorPicker.parentNode) {
        document.body.removeChild(colorPicker);
      }
      document.removeEventListener('click', handleClickOutside);
    };
    
    // 延迟添加点击外部事件，避免立即触发
    setTimeout(() => {
      document.addEventListener('click', handleClickOutside);
    }, 10);
    
    colorPicker.click();
  };

  // 为文本添加空格
  const addSpacesToText = (text) => {
    if (text.length < 2) return text;
    return text.split('').join(' ');
  };

  return (
    <>
      <div className="container">
        <header>
          <h1>物语风格文字生成器</h1>
          <p>支持纹理和自定义背景图片，生成独特的物语系列风格文字图像</p>
        </header>
        
        <div className="fix-notice">
          注意：加粗功能无法作用于明朝体，敬请谅解 
          <p>（若设备不支持明朝字体，则支持加粗） </p>
          <p>温馨提示：建议使用繁体中文并下载安装字体</p>
        </div>
        
        <div className="app-container">
          <div className="preview-panel">
            <div className="preview-container">
              <canvas id="previewCanvas" ref={canvasRef} width={1600} height={900}></canvas>
              <div className="size-display">
                {state.canvasWidth}×{state.canvasHeight} 
              </div>
            </div>
          </div>
        </div>
        
        {/* 侧边齿轮按钮 */}
        <div className="setting-gear-btn" onClick={() => setDrawerVisible(true)}>
          <SettingOutlined style={{ fontSize: '24px' }} />
        </div>

        {/* 控制面板抽屉 - SettingDrawer风格 */}
        <Drawer
          title="设置面板"
          placement="right"
          onClose={() => setDrawerVisible(false)}
          open={drawerVisible}
          width={600}
          mask={false}
          className="setting-drawer"
          closeIcon={	<CloseOutlined twoToneColor="#fff" />}
          styles={{
            header: { borderBottom: '1px solid #D4AF37' },
            body: { padding: '20px' }
          }}
        >
          <ControlPanel 
          state={state}
          setState={setState}
          customColors={customColors}
          setCustomColors={setCustomColors}
          currentBgType={currentBgType}
          setCurrentBgType={setCurrentBgType}
          colorMap={colorMap}
          openColorPicker={openColorPicker}
          openSolidBgColorPicker={openSolidBgColorPicker}
          addSpacesToText={addSpacesToText}
          updatePreview={updatePreview}
          saveImage={saveImage}
          showGridRef={showGridRef}
          updateShowGrid={(checked) => {
            showGridRef.current = checked;
            updatePreview();
          }}
        />
        </Drawer>
        
        {/* 保存状态提示 */}
        <div className={`save-status ${saveStatusVisible ? 'show' : ''} ${saveStatusError ? 'error' : ''}`} id="saveStatus">
          {saveStatusText}
        </div>
      </div>
      
      {/* 独立的footer */}
      <footer className="independent-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>相关资源</h4>
            <div className="footer-links">
              <a href="http://m.webcats.cn/bx/108332/57514/clock.html" target="_blank" className="link-btn">垃圾君的时钟</a>
              <a href="http://m.webcats.cn/bx/108332/57514/NameHunter.html" target="_blank" className="link-btn">汉字找茬王·物语人名</a>
              <a href="http://m.webcats.cn/bx/108332/57514/Drag2Setence.html" target="_blank" className="link-btn">喵喵绕口令排序挑战</a>
              <a href="http://m.webcats.cn/bx/108332/57514/monogatari.html" target="_blank" className="link-btn">物语资源传送门</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>相关下载</h4>
            <div className="footer-links">
              <a href="http://wwzh.lanzout.com/iJwZE33iio2j" target="_blank" className="link-btn">第六代离线版下载</a>
              <a href="http://m.webcats.cn/bx/108332/56802/fonts/HGPMinchoB.TTF" target="_blank" className="link-btn">下载字体 HGPMinchoB</a>
              <a href="http://m.webcats.cn/bx/108332/56802/fonts/MonotypeCorsiva.ttf" target="_blank" className="link-btn">下载字体 MonotypeCorsiva</a>
            </div>
          </div>
          
          <div className="footer-section footer-info">
            <h4>关于</h4>
            <p>背景制作：<a href="http://space.bilibili.com/410713032" target="_blank">正直灵魂工程师</a></p>
            <p>工具发布：<a href="http://space.bilibili.com/384650704" target="_blank">91047971901_bili</a></p>
            <p>更新日期：２０２５.１０.０２</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;