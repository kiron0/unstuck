#include <iostream>
#include <string>
#include <vector>
using namespace std;

int width;
string board;
vector<int> partners, asked;
int current = 0;

bool find_partner(int dark) {
    for (int light : {dark + 1, dark + width, dark - 1, dark - width}) {
        if (board[light] == '#' || asked[light] == current) continue;
        asked[light] = current;
        if (partners[light] < 0 || find_partner(partners[light])) {
            partners[light] = dark;
            return true;
        }
    }
    return false;
}

int main() {
    int h, w;
    cin >> h >> w;
    width = w + 2;
    board = string(width, '#');
    for (int i = 0; i < h; i++) {
        string row;
        cin >> row;
        board += "#" + row + "#";
    }
    board += string(width, '#');
    partners.assign(board.size(), -1);
    asked.assign(board.size(), 0);

    int count = 0;
    for (int tile = 0; tile < (int)board.size(); tile++) {
        if (board[tile] == '#' || (tile / width + tile % width) % 2 != 0) continue;
        current++;
        if (find_partner(tile)) count++;
    }
    cout << count << "\n";
}
