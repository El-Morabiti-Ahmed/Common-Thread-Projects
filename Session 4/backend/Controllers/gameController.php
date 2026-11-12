<?php
require __DIR__ . "/../Services/gameService.php";

class gameController{
    private gameService $Service;

    public function __construct()
    {
        $this->Service = new gameService();
    }

    public function handle(){
        if($_SERVER['REQUEST_METHOD'] === "GET"){
            echo json_encode($this->Service->toarray($this->Service->getall()));
            return;
        }

        if($_SERVER['REQUEST_METHOD'] === "POST" || $_SERVER['REQUEST_METHOD'] === "PUT"){
            $rawNew = file_get_contents("php://input");
            $new = json_decode($rawNew, true);

            if (!is_array($new) || empty(trim($new['name'] ?? '')) || empty(trim($new['platform'] ?? '')) || ($_SERVER['REQUEST_METHOD'] === "PUT" && filter_var($new['id'] ?? null, FILTER_VALIDATE_INT) === false)) {
                http_response_code(400);
                echo json_encode(["message" => "A valid game name, platform, and update ID are required."]);
                return;
            }

            if ($_SERVER['REQUEST_METHOD'] === "POST") {
                $games = $this->Service->getAll();
                $new['id'] = $games === [] ? 1 : max(array_map(fn($game) => $game->id, $games)) + 1;
                $game = new Game($new['id'], trim($new['name']), trim($new['platform']));
                $this->Service->save($game);
                echo json_encode(["message" => "Game added successfully.", "game" => $game]);
                return;
            }

            $game = new Game((int)$new['id'], trim($new['name']), trim($new['platform']));
            if (!$this->Service->update($game)) {
                http_response_code(404);
                echo json_encode(["message" => "Game not found."]);
                return;
            }
            echo json_encode(["message" => "Game updated successfully.", "game" => $game]);
            return;
        }

        if($_SERVER['REQUEST_METHOD'] === "DELETE"){
            $payload = json_decode(file_get_contents("php://input"), true);
            $id = filter_var($payload['id'] ?? $_GET['id'] ?? null, FILTER_VALIDATE_INT);
            if ($id === false || $id === null || $id < 1) {
                http_response_code(400);
                echo json_encode(["message" => "A valid game ID is required."]);
                return;
            }
            if (!$this->Service->delete($id)) {
                http_response_code(404);
                echo json_encode(["message" => "Game not found."]);
                return;
            }
            echo json_encode(["message" => "Game deleted successfully."]);
            return;
        }

        header('Allow: GET, POST, PUT, DELETE');
        http_response_code(405);
        echo json_encode(["message" => "Method not allowed."]);
    }
}
header("Content-Type: application/json");

$controller = new gameController;
$controller->handle();
?>
