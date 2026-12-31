#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, mule;
    cin >> n >> mule;
    vector<int> loads(n + 1), behind(n + 1);
    for (int i = 1; i <= n; i++) cin >> loads[i] >> behind[i];

    auto join = [&](int early, int late) {
        int last = 0;
        while (early && late) {
            int &light = loads[early] <= loads[late] ? early : late;
            behind[last] = light;
            last = light;
            light = behind[light];
        }
        behind[last] = early ? early : late;
        return behind[0];
    };

    array<int, 20> shelf{};
    while (mule) {
        int line = mule;
        mule = behind[mule];
        behind[line] = 0;
        size_t place = 0;
        for (; shelf[place]; place++) {
            line = join(shelf[place], line);
            shelf[place] = 0;
        }
        shelf[place] = line;
    }

    int front = 0;
    for (int earlier : shelf) front = join(earlier, front);
    for (; front; front = behind[front]) cout << front << (behind[front] ? ' ' : '\n');
}
