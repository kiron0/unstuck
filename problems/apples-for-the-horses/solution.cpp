#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, before;
    cin >> n >> before;
    long long total = 1, up = 0, down = 0;
    for (int i = 1; i < n; i++) {
        int horse;
        cin >> horse;
        if (horse > before) {
            up = down ? 1 : up + 1;
            down = 0;
            total += up + 1;
        } else if (horse == before) {
            up = down = 0;
            total++;
        } else {
            down++;
            total += down + (down > up);
        }
        before = horse;
    }
    cout << total << '\n';
}
