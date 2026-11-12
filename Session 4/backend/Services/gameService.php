<?php
require __DIR__ . "/baseService.php";
require __DIR__ . "/../DAO/gameDAO.php";
require __DIR__ . "/../classes/games.php";


class gameService extends baseService{
    private gameDAO $gameDAO;

    public function __construct()
    {
        $this->gameDAO = new gameDAO;
    }


    public function getAll(){
        $rawData = $this->gameDAO->getAll();
        $data = $rawData === null ? [] : json_decode($rawData, true);
        $games = [];

        foreach ($data as $game) {
            $games[] = new Game(
                $game['id'],
                $game['name'],
                $game['platform']
            );
        }

        return $games;
    }

    public function save($game){
        $games = $this->getAll();
        $games[] = $game;
        $this->gameDAO->save($games);
    }

    public function update(Game $updatedGame): bool{
        $games = $this->getAll();
        foreach ($games as $index => $game) {
            if ($game->id === $updatedGame->id) {
                $games[$index] = $updatedGame;
                $this->gameDAO->save($games);
                return true;
            }
        }
        return false;
    }

    public function delete(int $id): bool{
        $games = $this->getAll();
        $remaining = array_values(array_filter($games, fn($game) => $game->id !== $id));
        if (count($remaining) === count($games)) return false;
        $this->gameDAO->save($remaining);
        return true;
    }


    public function toarray(array $games){
        $data = [];
        foreach($games as $game){
            $data[] = ['id' => $game->id, 'name' => $game->name, 'platform' => $game->platform];
        }
        return $data;
    }
}


?>
