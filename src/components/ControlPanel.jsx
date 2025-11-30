import React, { useState, useEffect, useRef } from 'react';
import { Button, Switch, Tooltip, Dropdown, Menu, message, Upload } from 'antd';
import { SettingOutlined } from '@ant-design/icons';
import BackgroundSettings from './settings/BackgroundSettings';
import CanvasSettings from './settings/CanvasSettings';
import GlobalSettings from './settings/GlobalSettings';
import TopTextSettings from './settings/TopTextSettings';
import MiddleTextSettings from './settings/MiddleTextSettings';
import BottomTextSettings from './settings/BottomTextSettings';
import withCustomScrollbar from './withCustomScrollbar';

const ControlPanel = ({
  state,
  setState,
  customColors,
  setCustomColors,
  currentBgType,
  setCurrentBgType,
  colorMap,
  openColorPicker,
  openSolidBgColorPicker,
  addSpacesToText,
  updatePreview,
  saveImage,
  showGridRef,
  updateShowGrid
}) => {
  // 使用状态跟踪显示网格状态
  const [showGrid, setShowGrid] = useState(showGridRef?.current || false);

  // 处理显示网格开关变化
  const handleShowGridChange = (checked) => {
    setShowGrid(checked);
    if (showGridRef) {
      showGridRef.current = checked;
    }
    if (updateShowGrid) {
      updateShowGrid(checked);
    }
    updatePreview();
  };

  // 保存配置到localStorage
  const saveConfig = () => {
    const config = {
      state,
      customColors,
      currentBgType
    };
    localStorage.setItem('monogatariConfig', JSON.stringify(config));
    message.success('配置保存成功！');
  };

  // 加载配置
  const loadConfig = () => {
    const savedConfig = localStorage.getItem('monogatariConfig');
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      setState(config.state);
      setCustomColors(config.customColors);
      setCurrentBgType(config.currentBgType);
      updatePreview();
      message.success('配置加载成功！');
    } else {
      message.warning('没有找到保存的配置！');
    }
  };

  // 导出配置
  const exportConfig = () => {
    const config = {
      state,
      customColors,
      currentBgType
    };
    const dataStr = JSON.stringify(config, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'monogatari-config.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  // 从本地文件读取配置
  const handleConfigFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target.result);
        // 验证配置格式是否正确
        if (config.state && typeof config.customColors === 'object' && config.currentBgType) {
          setState(config.state);
          setCustomColors(config.customColors || {});
          setCurrentBgType(config.currentBgType);
          updatePreview();
          message.success('配置文件加载成功！');
        } else {
          message.error('配置文件格式不正确！');
        }
      } catch (error) {
        message.error('配置文件解析失败：' + error.message);
      }
    };
    reader.onerror = () => {
      message.error('文件读取失败！');
    };
    reader.readAsText(file);
    return false; // 阻止自动上传
  };
  
  // 创建一个隐藏的input用于文件选择
  const fileInputRef = useRef(null);
  
  const handleImportConfig = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // 配置菜单
  const configMenu = (
    <Menu>
      <Menu.Item key="save" onClick={saveConfig}>
        保存配置到本地存储
      </Menu.Item>
      <Menu.Item key="load" onClick={loadConfig}>
        从本地存储加载配置
      </Menu.Item>
      <Menu.Item key="import" onClick={handleImportConfig}>
        从文件导入配置
      </Menu.Item>
      <Menu.Item key="export" onClick={exportConfig}>
        导出配置到文件
      </Menu.Item>
    </Menu>
  );
  
  // 添加隐藏的文件输入元素
  const renderFileInput = (
    <input
      ref={fileInputRef}
      type="file"
      accept=".json"
      style={{ display: 'none' }}
      onChange={(e) => {
        const file = e.target.files[0];
        if (file) {
          handleConfigFileUpload(file);
        }
        // 清空input，允许重复选择同一文件
        if (e.target) {
          e.target.value = null;
        }
      }}
    />
  );

  return (
    <div className="control-panel-content">
      {renderFileInput}
      {/* 背景类型 */}
      <BackgroundSettings 
        state={state}
        setState={setState}
        currentBgType={currentBgType}
        setCurrentBgType={setCurrentBgType}
        colorMap={colorMap}
        openSolidBgColorPicker={openSolidBgColorPicker}
        updatePreview={updatePreview}
      />
      
      {/* 画布分辨率设置 */}
      <CanvasSettings 
        state={state}
        setState={setState}
        updatePreview={updatePreview}
      />
      
      {/* 全局设置 */}
      <GlobalSettings 
        state={state}
        setState={setState}
        updatePreview={updatePreview}
      />
      
      {/* 顶部文字设置 */}
      <TopTextSettings 
        state={state}
        setState={setState}
        colorMap={colorMap}
        openColorPicker={openColorPicker}
        addSpacesToText={addSpacesToText}
        updatePreview={updatePreview}
      />
      
      {/* 中部文字设置 */}
      <MiddleTextSettings 
        state={state}
        setState={setState}
        colorMap={colorMap}
        openColorPicker={openColorPicker}
        addSpacesToText={addSpacesToText}
        updatePreview={updatePreview}
      />
      
      {/* 底部文字设置 */}
      <BottomTextSettings 
        state={state}
        setState={setState}
        colorMap={colorMap}
        openColorPicker={openColorPicker}
        addSpacesToText={addSpacesToText}
        updatePreview={updatePreview}
      />
      
      {/* 显示网格设置 */}
      <div className="section">
        <h3 className="section-title">画布设置</h3>
        <div className="settings-group">
          <div className="setting-item">
            <label>显示网格：</label>
            <Switch 
              id="show-grid" 
              checked={showGrid}
              onChange={handleShowGridChange}
              checkedChildren="开启"
              unCheckedChildren="关闭"
            />
          </div>
        </div>
      </div>
      
      {/* 保存图片和配置管理按钮 */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
        <Dropdown.Button
            size="large"
          menu={{
            items: [
              {
                key: 'save-config',
                label: '保存配置到本地存储',
                onClick: saveConfig
              },
              {
                key: 'load-config',
                label: '从本地存储读取配置',
                onClick: loadConfig
              },
              {
                key: 'import-config',
                label: '从文件导入配置',
                onClick: handleImportConfig
              },
              {
                key: 'export-config',
                label: '导出配置到文件',
                onClick: exportConfig
              }
            ]
          }}
          buttonsRender={([leftButton, rightButton]) => [
            <Tooltip title="显示网格将无法保存图片" key="leftButton">
              {React.cloneElement(leftButton, {
                onClick: saveImage,
                disabled: showGrid,
                style: { 
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }
              })}
            </Tooltip>,
            React.cloneElement(rightButton, {
              icon: <SettingOutlined />,
              style: { 
                padding: '12px 16px',
                fontSize: '16px'
              }
            })
          ]}
          style={{ 
            width: '153px'
          }}
        >
          保存图片
        </Dropdown.Button>
      </div>
    </div>
  );
};

export default withCustomScrollbar(ControlPanel);