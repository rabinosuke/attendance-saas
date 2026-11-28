# 勤怠管理SaaS

勤怠管理用のWebアプリです。

## ローカル起動

初回は `.env.example` を `.env` にコピーし、ローカルHTTPS証明書、依存パッケージ、DBを準備します。準備済みの環境では、リポジトリのルートで次を実行します。

```bash
docker compose up -d db frontend platform-api nginx
```

[ログイン画面を開く](https://localhost:3000/login)
