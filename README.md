ENIGMA - App Mobile (Escape Room)
Projeto da UC de Soluções para Dispositivos Móveis (SDM), grupo 07. O app consome a API Django REST do sistema ENIGMA de gerenciamento de Escape Room.

Integrantes
maura27a
Laris44
alonsowi
VIT-0R22
GuiSouzaG
Telas
Login (autenticação com token)
Tela inicial
Salas: listagem, cadastro e edição
Temas: listagem, cadastro e edição
Clientes: listagem, cadastro e edição
Como rodar
Instalar as dependências: npm install
Deixar o back-end Django rodando em http://localhost:8000. O endereço está em src/api.ts.
Iniciar o app: npx expo start
Fazer login com um usuário do sistema (o mesmo do Django).
Organização do repositório
Uma branch por tela (ex.: feat/login, feat/salas), cada uma com Pull Request e merge na main.
src/screens: telas do app
src/navigation: menu lateral (Drawer)
src/api.ts: endereço da API e token
