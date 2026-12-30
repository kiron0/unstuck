#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> posts(n);
    for (int &post : posts) cin >> post;
    int most = 1, change = 0;
    vector<int> walks(3000);
    for (int step = -999; step < 1000; step++) {
        fill(walks.begin(), walks.end(), 0);
        for (int post : posts) {
            int walk = walks[post - step + 1000] + 1;
            walks[post + 1000] = walk;
            if (walk > most) {
                most = walk;
                change = step;
            }
        }
    }
    cout << most << ' ' << change << '\n';
}
