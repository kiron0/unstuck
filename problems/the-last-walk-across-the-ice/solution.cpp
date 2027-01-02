#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

vector<int> parent;

int find_root(int place) {
    while (parent[place] != place) place = parent[place] = parent[parent[place]];
    return place;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, columns;
    cin >> rows >> columns;
    const int wide = columns + 2, upper = 0, lower = wide * (rows + 2) - 1;
    vector<pair<int, int>> days(rows * columns);
    for (auto& [y, x] : days) cin >> y >> x;
    parent.resize(lower + 1);
    iota(parent.begin(), parent.end(), 0);
    vector<bool> frozen(lower + 1);
    for (int day = rows * columns - 1; day >= 0; day--) {
        auto [y, x] = days[day];
        int square = y * wide + x;
        frozen[square] = true;
        for (int step : {-wide, -1, 1, wide})
            if (frozen[square + step]) parent[find_root(square)] = find_root(square + step);
        if (y == 1) parent[find_root(square)] = find_root(upper);
        if (y == rows) parent[find_root(square)] = find_root(lower);
        if (find_root(upper) == find_root(lower)) {
            cout << day << "\n";
            break;
        }
    }
}
