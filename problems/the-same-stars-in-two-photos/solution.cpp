#include <iostream>
#include <set>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<long long, long long>> first(n), second(n);
    for (auto& [x, y] : first) cin >> x >> y;
    for (auto& [x, y] : second) cin >> x >> y;
    set<pair<long long, long long>> places(second.begin(), second.end());
    auto [start_x, start_y] = first[0];
    long long ux = first[1].first - start_x, uy = first[1].second - start_y;
    long long length = ux * ux + uy * uy;
    int ways = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            long long vx = second[j].first - second[i].first, vy = second[j].second - second[i].second;
            if (vx * vx + vy * vy != length) continue;
            long long cosine = vx * ux + vy * uy, sine = vy * ux - vx * uy;
            bool fits = true;
            for (auto [x, y] : first) {
                long long a = (x - start_x) * cosine - (y - start_y) * sine;
                long long b = (x - start_x) * sine + (y - start_y) * cosine;
                fits = a % length == 0 && b % length == 0 &&
                       places.count({second[i].first + a / length, second[i].second + b / length});
                if (!fits) break;
            }
            ways += fits;
        }
    }
    cout << ways << "\n";
}
