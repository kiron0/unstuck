#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<int, int>> people(n);
    for (auto& [height, front] : people) {
        cin >> height >> front;
        front = -front;
    }
    sort(people.begin(), people.end());

    vector<int> tree(n + 1);
    for (int i = 1; i <= n; i++) tree[i] = i & -i;
    vector<int> line(n + 1);
    for (auto [height, front] : people) {
        int place = 0, left = -front;
        for (int step = 1 << __lg(n); step; step >>= 1) {
            if (place + step <= n && tree[place + step] <= left) {
                place += step;
                left -= tree[place];
            }
        }
        line[++place] = height;
        for (int i = place; i <= n; i += i & -i) tree[i]--;
    }
    for (int place = 1; place <= n; place++) cout << line[place] << ' ';
    cout << '\n';
}
