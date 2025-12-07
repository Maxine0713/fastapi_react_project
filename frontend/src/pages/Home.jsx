
import { useEffect, useState } from 'react';
import { getTest } from '@/api/test';
const Home = () => {
  const [testData, setTestData] = useState(null);
  useEffect(() => {
    (async () => {
      const data = await getTest();
      setTestData(data);
    })();
  }, []);
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">
          <img src="https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo-shadow.png" alt="Logo" width="120" className="mb-4" />
          <h1 className="display-4 fw-bold mb-3">歡迎光臨</h1>
          <p className="lead mb-4">這是 React + Bootstrap 首頁範例。
            <br />
            <br />
            API回傳測試資料: {testData ? JSON.stringify(testData) : '載入中...'}
          </p>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">特色一</h5>
              <p className="card-text">簡潔美觀的介面設計，提升使用者體驗。</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">特色二</h5>
              <p className="card-text">支援多裝置響應式，手機、平板、桌機皆適用。</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">特色三</h5>
              <p className="card-text">可自訂擴充，輕鬆整合各種功能模組。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
