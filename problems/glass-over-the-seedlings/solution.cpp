#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int h, w;
    cin >> h >> w;
    int line = w + 2;
    string grid(line, '.');
    for (int y = 0; y < h; y++) {
        string row;
        cin >> row;
        grid += "." + row + ".";
    }
    grid += string(line, '.');
    vector<int> partner(grid.size(), -1), visited;
    function<bool(int)> find_partner = [&](int place) {
        visited[place] = 1;
        for (int other : {place + 1, place - 1, place + line, place - line}) {
            if (grid[other] != '*') continue;
            if (partner[other] == -1 || (!visited[partner[other]] && find_partner(partner[other]))) {
                partner[other] = place;
                partner[place] = other;
                return true;
            }
        }
        return false;
    };
    int pairs = 0, seedlings = 0;
    for (char square : grid) seedlings += square == '*';
    for (int before = -1; before != pairs;) {
        before = pairs;
        visited.assign(grid.size(), 0);
        for (size_t place = 0; place < grid.size(); place++) {
            bool dark = (place / line + place % line) % 2 == 0;
            if (dark && grid[place] == '*' && partner[place] == -1 && find_partner(place)) pairs++;
        }
    }
    cout << seedlings - pairs << "\n";
}
