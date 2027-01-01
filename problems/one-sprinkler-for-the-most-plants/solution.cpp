#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long r;
    cin >> n >> r;
    vector<pair<long long, long long>> plants(n);
    for (auto &[x, y] : plants) cin >> x >> y;

    int most = 1;
    for (auto [ax, ay] : plants) {
        for (auto [bx, by] : plants) {
            long long dx = bx - ax, dy = by - ay;
            long long apart = dx * dx + dy * dy, room = 4 * r * r - apart;
            if (apart == 0 || room < 0) continue;
            int count = 0;
            for (auto [px, py] : plants) {
                long long qx = px - ax, qy = py - ay;
                long long left = qx * (qx - dx) + qy * (qy - dy), right = dx * qy - dy * qx;
                count += left * abs(left) * apart <= right * abs(right) * room;
            }
            most = max(most, count);
        }
    }
    cout << most << '\n';
}
