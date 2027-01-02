#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int h, w;
    cin >> h >> w;
    vector<string> grid(h);
    for (string& row : grid) cin >> row;
    vector<vector<int>> links;
    vector<int> down_at(w);
    int down = 0;
    for (int row = 0; row < h; row++) {
        for (int column = 0; column < w; column++) {
            if (column == 0 || grid[row][column - 1] == '#') links.emplace_back();
            if (row == 0 || grid[row - 1][column] == '#') down_at[column] = down++;
            if (grid[row][column] == '.') links.back().push_back(down_at[column]);
        }
    }

    int across = links.size(), pairs = 0;
    vector<int> partner(down, -1), matched(across), visited;
    function<bool(int)> try_pair = [&](int stretch) {
        visited[stretch] = 1;
        for (int other : links[stretch]) {
            if (partner[other] == -1 || (!visited[partner[other]] && try_pair(partner[other]))) {
                partner[other] = stretch;
                return true;
            }
        }
        return false;
    };
    for (int before = -1; before != pairs;) {
        before = pairs;
        visited.assign(across, 0);
        for (int stretch = 0; stretch < across; stretch++) {
            if (!matched[stretch] && !visited[stretch] && try_pair(stretch)) {
                matched[stretch] = 1;
                pairs++;
            }
        }
    }
    cout << pairs << "\n";
}
