import React from 'react';
import { Select } from 'antd';

const GlobalSettings = ({ state, setState, updatePreview }) => {
  // 处理状态更新
  const handleStateChange = (key, value) => {
    setState(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="section">
      <h3 className="section-title">全局设置</h3>
      <div className="settings-group">
        <div className="setting-item">
          <label>布局方向:</label>
          <Select 
            id="layout-direction" 
            value={state.layoutDirection}
            onChange={(value) => handleStateChange('layoutDirection', value)}
            style={{ width: '120px' }}
          >
            <Select.Option value="horizontal">横向</Select.Option>
            <Select.Option value="vertical">纵向</Select.Option>
          </Select>
        </div>
        <div className="version-links">
          版本设置：
          <a href="http://m.webcats.cn/bx/108332/57514/v5.html" className="link-btn">第五代</a>
          <a href="http://m.webcats.cn/bx/108332/57514/DEBUGv6.html" className="link-btn">第六代（ToDataURL）</a>
        </div>
      </div>
      
      {/* 字体预览 */}
      <div className="font-preview">
        <div className="font-preview-item">
          <div className="font-preview-title">HGPMinchoB 字体预览</div>
          <div className="font-preview-text" style={{ fontFamily: 'HGPMinchoB, serif' }}>化物语、伪物语、猫物语…<br />書體使用HGPMinChoB</div>
        </div>
        <div className="font-preview-item">
          <div className="font-preview-title">MonotypeCorsiva 字体预览</div>
          <div className="font-preview-text" style={{ fontFamily: 'MonotypeCorsiva, serif' }}>Monogatari Series</div>
        </div>
        <div className="texture-notice">提示：<br />⒈该模块仅用于测试在线字体是否加载<br />⒉如您所见，明朝体对简体中文不友好，您可以选择那个字母模式让浏览器使用回调字体<br />⒊画布上英文字体可能仍需下载字体并安装到本地</div>
      </div>
    </div>
  );
};

export default GlobalSettings;