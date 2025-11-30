import React, { useState, useRef, useEffect } from 'react';
import { Button, Select, Tooltip, Slider, Upload, message, Segmented } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
  
  // 根据颜色名称获取对应的颜色值
  const getColorValue = (colorName) => {
    const colorMap = {
      '深灰': '#333333',
      '纯白': '#FFFFFF',
      '纯黑': '#000000',
      '橙色': '#FFA500',
      '血红色': '#8B0000',
      '冷静蓝': '#4682B4',
      '浅绿色': '#90EE90',
      '深棕色': '#A52A2A',
      '红色': '#FF0000',
      '蓝色': '#0000FF',
      '灰色': '#808080',
      '自定义': '#333333' // 默认自定义为深灰色
    };
    return colorMap[colorName] || '#333333';
  };
  
  const DynamicBgSelectStyle = () => {
  return (
    <style jsx global>{`
      .custom-color-selector-container {
        display: flex;
        flex-direction: column;
        gap: 10px;
        align-items: flex-start;
      }
      
      .color-options-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
        width: 300px;
      }
      
      .color-option {
        width: 100%;
        height: 40px;
        border-radius: 6px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid transparent;
        transition: all 0.2s ease;
        position: relative;
        overflow: hidden;
      }
      
      .color-option:hover {
        border-color: #d4af37;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
      }
      
      .color-option.selected {
        border-color: #d4af37;
        box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.3);
      }
      
      .color-name {
        font-size: 12px;
        font-weight: bold;
        color: #ffffff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
        pointer-events: none;
      }
      
      .selected-indicator {
        position: absolute;
        top: 4px;
        right: 4px;
        width: 16px;
        height: 16px;
        background-color: #d4af37;
        color: #000000;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: bold;
      }
      
      .custom-option {
        background-image: linear-gradient(45deg, #ccc 25%, transparent 25%),
                          linear-gradient(-45deg, #ccc 25%, transparent 25%),
                          linear-gradient(45deg, transparent 75%, #ccc 75%),
                          linear-gradient(-45deg, transparent 75%, #ccc 75%);
        background-size: 8px 8px;
        background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
      }
    `}</style>
  );
};
  
  // 自定义分段选择器的黑金配色样式
  const CustomSegmentedStyle = () => (
    <style>{`
      /* 容器样式 */
      .custom-segmented-container {
        display: flex;
        background-color: #1a1a1a;
        border: 1px solid #D4AF37;
        border-radius: 4px;
        width: 100%;
        margin-bottom: 20px;
        overflow: hidden;
      }
      
      /* 选项基础样式 */
      .custom-segmented-item {
        flex: 1;
        padding: 10px 16px;
        text-align: center;
        cursor: pointer;
        color: #D4AF37;
        background-color: #1a1a1a;
        border-right: 1px solid #D4AF37;
        transition: all 0.3s ease;
        user-select: none;
      }
      
      /* 移除最后一个选项的右边框 */
      .custom-segmented-item:last-child {
        border-right: none;
      }
      
      /* 选中状态 */
      .custom-segmented-item.active {
        background-color: #D4AF37;
        color: #1a1a1a;
        font-weight: bold;
      }
      
      /* 未选中状态悬停 */
      .custom-segmented-item:not(.active):hover {
        background-color: #2a2a2a;
        color: #E4BF47;
      }
      
      /* 选中状态悬停 */
      .custom-segmented-item.active:hover {
        background-color: #E4BF47;
      }
      
      /* 自定义Select动画 */
      @keyframes dropdownSlide {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      /* 自定义滚动条样式 */
      .select-dropdown::-webkit-scrollbar {
        width: 6px;
      }
      
      .select-dropdown::-webkit-scrollbar-track {
        background: #111;
        border-radius: 3px;
      }
      
      .select-dropdown::-webkit-scrollbar-thumb {
        background: #EDB96C;
        border-radius: 3px;
      }
      
      .select-dropdown::-webkit-scrollbar-thumb:hover {
        background: #F3B02F;
      }
    `}</style>
  );
  
  // 自定义颜色选择器样式
  const colorOptionsStyle = {
    customColorSelectorContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    colorOptionsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
      gap: '8px',
    },
    colorOption: {
      position: 'relative',
      height: '40px',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: '2px solid transparent',
    },
    customOption: {
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
    selected: {
      borderColor: '#EDB96C',
      transform: 'scale(1.05)',
    },
    colorName: {
      color: '#fff',
      fontSize: '12px',
      fontWeight: 'bold',
      textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
    },
    selectedIndicator: {
      position: 'absolute',
      top: '2px',
      right: '2px',
      color: '#fff',
      backgroundColor: '#EDB96C',
      borderRadius: '50%',
      width: '16px',
      height: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '10px',
    },
    // 自定义Select样式 - 黑金主题优化
    customSelect: {
      position: 'relative',
      width: '100%',
      zIndex: 10,
    },
    selectTrigger: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 16px',
      backgroundColor: '#000',
      border: '1px solid #EDB96C', // 金色边框
      borderRadius: '8px', // 更大的圆角
      cursor: 'pointer',
      boxShadow: '0 2px 8px rgba(237, 185, 108, 0.15)', // 金色阴影
      transition: 'all 0.2s ease-in-out', // 更流畅的过渡
      outline: 'none', // 移除默认轮廓
      '&:hover': {
        backgroundColor: 'rgba(237, 185, 108, 0.1)',
        borderColor: '#F3B02F',
        boxShadow: '0 3px 12px rgba(237, 185, 108, 0.25)',
        transform: 'translateY(-1px)',
      },
    },
    selectedColorPreview: {
      width: '28px',
      height: '28px',
      borderRadius: '6px',
      border: '1px solid rgba(237, 185, 108, 0.5)',
      boxShadow: '0 0 4px rgba(237, 185, 108, 0.3)',
    },
    selectedText: {
      flex: 1,
      color: '#EDB96C',
      fontSize: '15px',
      fontWeight: 'bold',
      letterSpacing: '0.5px',
    },
    arrowIcon: {
      color: '#EDB96C',
      fontSize: '14px',
      transition: 'transform 0.2s ease-in-out',
      marginLeft: '8px',
    },
    arrowUp: {
      transform: 'rotate(180deg)',
    },
    selectDropdown: {
      position: 'absolute',
      top: '100%',
      left: '0',
      right: '0',
      marginTop: '2px', // 更贴近原生的间距
      backgroundColor: '#000',
      border: '1px solid #EDB96C', // 金色边框
      borderRadius: '8px', // 统一的圆角
      maxHeight: '180px',
      overflowY: 'auto',
      zIndex: 1000,
      boxShadow: '0 6px 16px rgba(237, 185, 108, 0.2)', // 更明显的阴影
      animation: 'dropdownSlide 0.15s ease-out forwards', // 更快的动画
      opacity: 0,
      transform: 'translateY(-10px)',
    },
    selectOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '8px 16px',
      cursor: 'pointer',
      transition: 'background-color 0.1s ease-in-out', // 更快的过渡
      borderBottom: '1px solid #333',
      outline: 'none',
      '&:hover': {
        backgroundColor: 'rgba(237, 185, 108, 0.15)',
        paddingLeft: '20px',
      },
      '&:last-child': {
        borderBottom: 'none',
      },
    },
    selectOptionSelected: {
      backgroundColor: 'rgba(237, 185, 108, 0.2)',
      color: '#F3B02F',
      borderLeft: '4px solid #EDB96C',
    },
    optionColorPreview: {
      width: '24px',
      height: '24px',
      borderRadius: '6px',
      border: '1px solid rgba(237, 185, 108, 0.3)',
    },
    optionLabel: {
      flex: 1,
      color: '#EDB96C',
      fontSize: '15px',
      fontWeight: '500',
    },
    optionCheckmark: {
      color: '#EDB96C',
      fontWeight: 'bold',
      fontSize: '16px',
    },
  };


// 引入背景图片
import bg3E4534 from '@/images/3E4534.png';
import bg565981 from '@/images/565981.png';
import bg68D8F0 from '@/images/68D8F0.png';
import bgA2C92F from '@/images/A2C92F.png';
import bgB09B80 from '@/images/B09B80.png';
import bgC6260C from '@/images/C6260C.png';
import bgEDB96C from '@/images/EDB96C.png';
import bgF3B02F from '@/images/F3B02F.png';
import bgF9F7F7 from '@/images/F9F7F7.png';
import bgFD9082 from '@/images/FD9082.png';

console.log(bg3E4534)

const BackgroundSettings = ({ 
  state, 
  setState, 
  currentBgType, 
  setCurrentBgType, 
  colorMap, 
  openSolidBgColorPicker,
  updatePreview
}) => {
  // 处理状态更新
  const handleStateChange = (key, value) => {
    setState(prev => ({
      ...prev,
      [key]: value
    }));
  };
  
  // 自定义Select状态
  const [isColorSelectOpen, setIsColorSelectOpen] = useState(false);
  
  // 辅助函数：获取选中颜色的标签
  const getSelectedColorLabel = () => {
    return state.solidBgColor;
  };
  
  // 切换颜色选择器显示状态
  const toggleColorSelect = () => {
    setIsColorSelectOpen(!isColorSelectOpen);
  };
  
  // 点击外部关闭下拉框
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.custom-select')) {
        setIsColorSelectOpen(false);
      }
    };
    
    if (isColorSelectOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isColorSelectOpen]);

  // 处理背景图片选择
  const handleBgImageSelect = (bgImage) => {
    console.log(bgImage)
    setState(prev => ({
      ...prev,
      backgroundImage: bgImage.image,
      customBackgroundImage: null // 清除自定义背景
    }));
    updatePreview(); // 立即更新预览
  };

  // 处理自定义图片上传
  const handleCustomImageUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageDataUrl = e.target.result;
      setState(prev => ({
        ...prev,
        backgroundImage: 'custom',
        customBackgroundImage: imageDataUrl
      }));
      updatePreview(); // 立即更新预览
      message.success('自定义背景图片上传成功！');
    };
    reader.onerror = () => {
      message.error('自定义背景图片上传失败！');
    };
    reader.readAsDataURL(file);
    return false; // 阻止自动上传
  };

  // 可用的背景图片列表，包含对应的背景色
  const backgroundImages = [
    { image: '3E4534.png', color: '#3E4534', src: bg3E4534 },
    { image: '565981.png', color: '#565981', src: bg565981 },
    { image: '68D8F0.png', color: '#68D8F0', src: bg68D8F0 },
    { image: 'A2C92F.png', color: '#A2C92F', src: bgA2C92F },
    { image: 'B09B80.png', color: '#B09B80', src: bgB09B80 },
    { image: 'C6260C.png', color: '#C6260C', src: bgC6260C },
    { image: 'EDB96C.png', color: '#EDB96C', src: bgEDB96C },
    { image: 'F3B02F.png', color: '#F3B02F', src: bgF3B02F },
    { image: 'F9F7F7.png', color: '#F9F7F7', src: bgF9F7F7 },
    { image: 'FD9082.png', color: '#FD9082', src: bgFD9082 }
  ];

  return (
      <div className="section">
        <CustomSegmentedStyle />
        <h3 className="section-title">背景类型</h3>
      {/* 自定义分段选择器组件 */}
          <div className="custom-segmented-container">
            <div 
              className={`custom-segmented-item ${currentBgType === 'image' ? 'active' : ''}`}
              onClick={() => {
                setCurrentBgType('image');
                updatePreview(); // 立即更新预览
              }}
            >
              图片背景模式
            </div>
            <div 
              className={`custom-segmented-item ${currentBgType === 'solid' ? 'active' : ''}`}
              onClick={() => {
                setCurrentBgType('solid');
                updatePreview(); // 立即更新预览
              }}
            >
              自由调色模式
            </div>
          </div>
      
      {/* 图片背景设置 */}
      {currentBgType === 'image' && (
        <div id="image-bg-settings" className="image-bg-settings">
          <p>选择内置背景或上传自定义图片</p>
          <div className="background-grid">
            {backgroundImages.map((bgItem, index) => (
              <div 
                key={index}
                className={`bg-preview ${state.backgroundImage === bgItem.image ? 'active' : ''}`}
                data-bg={bgItem.image}
                style={{ 
                  backgroundImage: `url(${bgItem.src})`,
                  backgroundColor: bgItem.color, // 使用对应的色号作为背景色
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '2px solid transparent',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  aspectRatio: '4/3',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onClick={() => handleBgImageSelect(bgItem)}
              >
                {state.backgroundImage === bgItem.image && (
                  <div style={{ 
                    position: 'absolute',
                    top: 5,
                    right: 5,
                    width: 20,
                    height: 20,
                    backgroundColor: '#D4AF37',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1a1a1a',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    ✓
                  </div>
                )}
              </div>
            ))}
            <div 
              className={`bg-preview bg-custom ${state.backgroundImage === 'custom' ? 'active' : ''}`}
              style={{
                backgroundColor: '#414041',
                border: state.backgroundImage === 'custom' ? '2px solid #D4AF37' : '2px dashed #D4AF37',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                aspectRatio: '4/3',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <Upload
                accept="image/*"
                beforeUpload={handleCustomImageUpload}
                showUploadList={false}
              >
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                  padding: '20px',
                  color: '#D4AF37',
                  transition: 'all 0.3s ease'
                }}>
                  <UploadOutlined style={{ fontSize: '32px', marginBottom: '12px' }} />
                  <div style={{ 
                    fontSize: '14px',
                    fontWeight: 'bold',
                    textAlign: 'center'
                  }}>
                    上传自定义图片
                  </div>
                  <div style={{ 
                    fontSize: '12px',
                    marginTop: '8px',
                    textAlign: 'center',
                    opacity: 0.8
                  }}>
                    支持 JPG、PNG 格式
                  </div>
                </div>
              </Upload>
            </div>
          </div>
        </div>
      )}
      
      {/* 纯色背景设置 */}
      {currentBgType === 'solid' && (
        <div id="solid-bg-settings" className="solid-bg-settings">
          <div className="solid-color-selector">
            <label>背景颜色:</label>
            <div className="custom-color-selector-container">
              {/* 自定义Select下拉框 */}
              <div className="custom-select" style={{ position: 'relative', width: '100%' }}>
                {/* 选择器触发按钮 */}
                <div
                  className="select-trigger"
                  onClick={() => setIsColorSelectOpen(!isColorSelectOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 15px',
                    backgroundColor: '#000',
                    border: '2px solid #EDB96C',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    outline: 'none',
                    boxShadow: '0 2px 8px rgba(237, 185, 108, 0.15)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(237, 185, 108, 0.1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(237, 185, 108, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#000';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(237, 185, 108, 0.15)';
                  }}
                >
                  {/* 颜色预览 */}
                  <div 
                    className="selected-color-preview"
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      borderRadius: '6px',
                      border: '1px solid #fff',
                      backgroundColor: getColorValue(state.solidBgColor === '自定义' ? state.customColor : (state.solidBgColor || '深灰')) 
                    }}
                  />
                  {/* 选中文字 */}
                  <span className="selected-text" style={{ flex: 1, color: '#EDB96C' }}>
                    {state.solidBgColor || '深灰'}
                  </span>
                  {/* 箭头图标 */}
                  <span 
                    className={`arrow-icon ${isColorSelectOpen ? 'arrow-up' : ''}`}
                    style={{
                      color: '#EDB96C',
                      transition: 'transform 0.2s ease',
                      transform: isColorSelectOpen ? 'rotate(180deg)' : 'rotate(0)'
                    }}
                  >
                    ▼
                  </span>
                </div>
                
                {/* 下拉选项 */}
                {isColorSelectOpen && (
                  <div 
                    className="select-dropdown"
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '0',
                      right: '0',
                      marginTop: '2px',
                      backgroundColor: '#000',
                      border: '2px solid #EDB96C',
                      borderRadius: '8px',
                      maxHeight: '200px',
                      overflowY: 'auto',
                      zIndex: 1000,
                      boxShadow: '0 6px 16px rgba(237, 185, 108, 0.2)',
                      animation: 'dropdownSlide 0.2s ease-out forwards'
                    }}
                  >
                    {/* 预设颜色选项 */}
                    {["深灰", "纯白", "纯黑", "橙色", "血红色", "冷静蓝", "浅绿色", "深棕色", "红色", "蓝色", "灰色"].map((color) => {
                      const colorValue = getColorValue(color);
                      return (
                        <div
                          key={color}
                          className={`select-option ${state.solidBgColor === color ? 'select-option-selected' : ''}`}
                          onClick={() => {
                            handleStateChange('solidBgColor', color);
                            setIsColorSelectOpen(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 15px',
                            cursor: 'pointer',
                            borderBottom: '1px solid #222',
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            // 使用对应颜色的半透明背景
                            e.currentTarget.style.backgroundColor = `${colorValue}20`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }}
                        >
                          <div 
                            className="option-color-preview"
                            style={{ 
                              width: '20px', 
                              height: '20px', 
                              borderRadius: '4px',
                              backgroundColor: colorValue 
                            }}
                          />
                          <span className="option-label" style={{ flex: 1, color: '#EDB96C' }}>{color}</span>
                          {state.solidBgColor === color && (
                            <span className="option-checkmark" style={{ color: '#EDB96C' }}>✓</span>
                          )}
                        </div>
                      );
                    })}
                    
                    {/* 自定义颜色选项 */}
                    <div
                      className={`select-option ${state.solidBgColor === '自定义' ? 'select-option-selected' : ''}`}
                      onClick={(event) => {
                        handleStateChange('solidBgColor', '自定义');
                        // 创建并显示调色盘
                        const targetRect = event.currentTarget.getBoundingClientRect();
                        const colorPickerContainer = document.createElement('div');
                        colorPickerContainer.id = 'custom-color-picker';
                        colorPickerContainer.style.cssText = `
                          position: absolute;
                          top: ${targetRect.bottom + window.scrollY}px;
                          left: ${targetRect.left + window.scrollX}px;
                          background: #000;
                          border: 1px solid #EDB96C;
                          border-radius: 8px;
                          padding: 16px;
                          zIndex: 2000;
                          boxShadow: 0 4px 12px rgba(237, 185, 108, 0.3);
                        `;

                        // 创建调色盘颜色网格
                        const colors = [
                          '#000000', '#333333', '#666666', '#999999', '#CCCCCC', '#FFFFFF',
                          '#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3',
                          '#FF00FF', '#8B0000', '#A52A2A', '#CD853F', '#808000', '#008000', '#008080',
                          '#00CED1', '#1E90FF', '#4169E1', '#8A2BE2', '#FF69B4', '#DC143C'
                        ];

                        const colorGrid = document.createElement('div');
                        colorGrid.style.cssText = `
                          display: grid;
                          grid-template-columns: repeat(8, 1fr);
                          gap: 8px;
                          margin-bottom: 12px;
                        `;

                        colors.forEach(color => {
                          const colorBlock = document.createElement('div');
                          colorBlock.style.cssText = `
                            width: 30px;
                            height: 30px;
                            background-color: ${color};
                            border-radius: 4px;
                            cursor: pointer;
                            border: 1px solid transparent;
                            transition: all 0.2s ease;
                          `;
                          colorBlock.title = color;
                          
                          colorBlock.addEventListener('mouseenter', (e) => {
                            e.target.style.transform = 'scale(1.1)';
                            e.target.style.boxShadow = '0 0 0 2px #EDB96C';
                          });
                          
                          colorBlock.addEventListener('mouseleave', (e) => {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = 'none';
                          });
                          
                          colorBlock.addEventListener('click', () => {
                            handleStateChange('customColor', color);
                            removeColorPicker();
                          });
                          
                          colorGrid.appendChild(colorBlock);
                        });

                        // 添加关闭按钮
                        const closeButton = document.createElement('button');
                        closeButton.textContent = '关闭';
                        closeButton.style.cssText = `
                          width: 100%;
                          padding: 8px;
                          background: #EDB96C;
                          color: #000;
                          border: none;
                          border-radius: 4px;
                          cursor: pointer;
                          font-weight: bold;
                          transition: background-color 0.2s ease;
                        `;
                        closeButton.addEventListener('mouseenter', () => {
                          closeButton.style.backgroundColor = '#F3B02F';
                        });
                        closeButton.addEventListener('mouseleave', () => {
                          closeButton.style.backgroundColor = '#EDB96C';
                        });
                        closeButton.addEventListener('click', removeColorPicker);

                        colorPickerContainer.appendChild(colorGrid);
                        colorPickerContainer.appendChild(closeButton);
                        document.body.appendChild(colorPickerContainer);

                        // 点击外部关闭调色盘
                        function handleClickOutside(event) {
                          if (!colorPickerContainer.contains(event.target) && 
                              !event.target.closest('.select-option')) {
                            removeColorPicker();
                          }
                        }

                        function removeColorPicker() {
                          if (colorPickerContainer.parentNode) {
                            document.body.removeChild(colorPickerContainer);
                            document.removeEventListener('click', handleClickOutside);
                          }
                        }

                        document.addEventListener('click', handleClickOutside);
                        setIsColorSelectOpen(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 15px',
                        cursor: 'pointer',
                        borderBottom: 'none',
                        transition: 'background-color 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(237, 185, 108, 0.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      <div 
                        className="option-color-preview"
                        style={{ 
                          width: '20px', 
                          height: '20px', 
                          borderRadius: '4px',
                          backgroundColor: getColorValue(state.customColor) 
                        }}
                      />
                      <span className="option-label" style={{ flex: 1, color: '#EDB96C' }}>自定义</span>
                      {state.solidBgColor === '自定义' && (
                        <span className="option-checkmark" style={{ color: '#EDB96C' }}>✓</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          

          
          <div className="settings-group">
            <Tooltip title="纹理浓度值越大，画面可能越来越白">
              <div className="setting-item">
                <label>纹理浓度:</label>
                <div className="slider-control-group">
                  <Button 
                    className="slider-btn" 
                    onClick={() => handleStateChange('textureOpacity', Math.max(0, state.textureOpacity - 1))}
                  >
                    -
                  </Button>
                  <Slider
                    id="texture-opacity"
                    min={0}
                    max={100}
                    value={state.textureOpacity}
                    onChange={(value) => handleStateChange('textureOpacity', value)}
                    style={{ flex: 1, margin: '0 10px' }}
                  />
                  <Button 
                    className="slider-btn" 
                    onClick={() => handleStateChange('textureOpacity', Math.min(100, state.textureOpacity + 1))}
                  >
                    +
                  </Button>
                  <span id="texture-opacity-value" className="slider-value">{state.textureOpacity}%</span>
                </div>
              </div>
            </Tooltip>
          </div>
        </div>
      )}
    </div>
  );
};

export default BackgroundSettings;