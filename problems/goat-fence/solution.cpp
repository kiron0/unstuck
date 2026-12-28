#include <bits/stdc++.h>
using namespace std;

using Post = complex<long long>;

long long cross(Post a, Post b) {
    return a.real() * b.imag() - a.imag() * b.real();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<long long, long long>> posts(n);
    for (auto &[x, y] : posts) cin >> x >> y;
    sort(posts.begin(), posts.end());

    long long area = 0;
    set<pair<long long, long long>> touched;
    for (int pass = 0; pass < 2; pass++) {
        vector<Post> side;
        for (auto [x, y] : posts) {
            Post post(x, y);
            while (side.size() > 1 && cross(side.back() - side[side.size() - 2], post - side.back()) < 0) side.pop_back();
            side.push_back(post);
        }
        for (size_t i = 0; i < side.size(); i++) {
            if (i > 0) area += cross(side[i - 1], side[i]);
            touched.insert({side[i].real(), side[i].imag()});
        }
        reverse(posts.begin(), posts.end());
    }

    cout << area << ' ' << touched.size() << '\n';
}
