<?php

class gameDAO{
    private static string $JSONfile = __DIR__ . "/../data/games.json";

    public function getall(){
        $contents = file_get_contents(self::$JSONfile);
        return $contents === false ? '[]' : $contents;
    }

    public function save($games){
        file_put_contents(self::$JSONfile, json_encode(array_values($games), JSON_PRETTY_PRINT), LOCK_EX);
    }
}
?>
